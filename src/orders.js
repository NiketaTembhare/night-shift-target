function discount(order) {
  if (order) {
    if (order.items) {
      if (order.items.length > 0) {
        for (let i = 0; i < order.items.length; i++) {
          if (order.items[i].price > 100) {
            if (order.customer === 'vip') {
              return order.items[i].price * 0.8;
            } else if (order.customer === 'regular') {
              return order.items[i].price * 0.9;
            }
          }
        }
      }
    }
  }
  return 0;
}

function label(n) {
  return n > 10 ? (n > 100 ? 'huge' : 'big') : (n > 5 ? 'medium' : 'small');
}

function status(code) {
  if (code === 'pending') { return 'Order is pending'; }
  if (code === 'shipped') { return 'Order is shipped'; }
  if (code === 'pending-review') { return 'Order is pending'; }
  return 'Order is pending';
}

module.exports = { discount, label, status };
