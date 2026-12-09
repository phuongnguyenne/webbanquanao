// Trang giỏ hàng: dùng chung dữ liệu localStorage 'giohang_Storage' với toàn site (PP trong site.js)
window.onCart=function(){
  const c=PP.cart(),tb=document.getElementById('addCart');if(!tb)return;
  tb.innerHTML=c.length?c.map((x,i)=>`<tr><td data-l="STT">${i+1}</td><td data-l="Sản phẩm">${x.ten}${x.sz?`<br><small>Size: ${x.sz}</small>`:''}</td><td data-l="Hình ảnh"><img src="images/${x.hinh}" alt="${x.ten}"></td>
    <td data-l="Số lượng"><span class="qt"><button data-q="${x.id}|-1|${x.sz||''}" aria-label="Giảm số lượng">−</button><span>${x.sl}</span><button data-q="${x.id}|1|${x.sz||''}" aria-label="Tăng số lượng">+</button></span></td>
    <td data-l="Đơn giá">${fmt(x.gia)}</td><td data-l="Thành tiền">${fmt(x.gia*x.sl)}</td><td><button data-del="${x.id}|${x.sz||''}">Xóa</button></td></tr>`).join(''):'<tr><td colspan="7" style="text-align:center;padding:40px">Giỏ hàng đang trống. <a href="san-pham.html" style="text-decoration:underline">Mua sắm ngay</a></td></tr>';
  document.getElementById('tongtien').textContent=fmt(PP.total());
};
document.getElementById('productAll').innerHTML=ds.slice(0,4).map(PP.card).join('');
onCart();
document.querySelector('.cart-bottom-note').insertAdjacentHTML('afterend','<a class="btn" id="pay" href="#">Thanh toán</a>');
document.getElementById('pay').onclick=e=>{e.preventDefault();if(!PP.cart().length)return PP.toast('Giỏ hàng đang trống');PP.save([]);PP.toast('Đặt hàng thành công! Cảm ơn bạn.')};
