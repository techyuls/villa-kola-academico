(function(root){
  const status=(item)=>item.stock===0?'empty':item.stock<item.min?'low':'ok';
  function validateMovement(state,m){
    if(!m||!['entrada','salida'].includes(m.type))return 'Selecciona un tipo de movimiento válido.';
    if(!Number.isInteger(m.quantity)||m.quantity<=0)return 'La cantidad debe ser un entero mayor que cero.';
    const item=state.items.find(x=>x.sku===m.sku&&x.warehouse===m.warehouse);
    if(!item)return 'El producto no existe en ese almacén.';
    if(m.type==='salida'&&m.quantity>item.stock)return `Stock insuficiente. Disponible: ${item.stock} unidades.`;
    return '';
  }
  function applyMovement(state,m){
    const error=validateMovement(state,m);if(error)throw new Error(error);
    const next={items:state.items.map(x=>x.sku===m.sku&&x.warehouse===m.warehouse?{...x,stock:x.stock+(m.type==='entrada'?m.quantity:-m.quantity)}:{...x}),movements:[{...m,id:`MOV-${Date.now()}`,date:new Date().toISOString()},...state.movements]};return next;
  }
  function summarize(state){return {units:state.items.reduce((a,x)=>a+x.stock,0),skus:new Set(state.items.map(x=>x.sku)).size,low:state.items.filter(x=>x.stock<x.min).length,movements:state.movements.length};}
  function replenishment(state){return state.items.filter(x=>x.stock<x.min).map(x=>({...x,replenish:Math.max(0,x.target-x.stock)})).sort((a,b)=>(a.stock-a.min)-(b.stock-b.min));}
  const api={status,validateMovement,applyMovement,summarize,replenishment};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VillaKolaCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
