/* POPPOP – layout dùng chung: header, giỏ hàng, tìm kiếm, đăng nhập, footer */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LOAI={'t-shirt':'T-Shirt','outerwear':'Outerwear','blind-box':'Blindbox'};
const fmt=n=>Number(n).toLocaleString('vi-VN')+'₫',KEY='giohang_Storage';
const PP={
  cart(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}},
  save(c){localStorage.setItem(KEY,JSON.stringify(c));PP.draw()},
  add(id,q=1,sz=''){const c=PP.cart(),f=c.find(x=>x.id==id&&(x.sz||'')===sz);f?f.sl+=q:c.push({...ds.find(x=>x.id==id),sl:q,sz});PP.save(c);PP.toast('Đã thêm vào giỏ hàng');PP.show('#drawer')},
  qty(id,d,sz=''){const c=PP.cart(),f=c.find(x=>x.id==id&&(x.sz||'')===sz);if(!f)return;f.sl=Math.max(1,f.sl+d);PP.save(c)},
  del(id,sz=''){PP.save(PP.cart().filter(x=>!(x.id==id&&(x.sz||'')===sz)))},
  total:()=>PP.cart().reduce((s,x)=>s+x.gia*x.sl,0),
  card:p=>`<article class="pc"><a class="im" href="detail.html?id=${p.id}"><span class="nw">New</span><img loading="lazy" src="images/${p.hinh}" alt="${p.ten}"></a><h3><a href="detail.html?id=${p.id}">${p.ten}</a></h3><p class="pr">${fmt(p.gia)}</p><div class="ac"><button data-add="${p.id}">Thêm vào giỏ</button><button class="o" data-qv="${p.id}">Xem nhanh</button></div></article>`,
  show(s){$(s).classList.add('show');document.body.classList.add('lock')},
  hide(){$$('.show:not(.toast):not(#top)').forEach(e=>e.classList.remove('show'));document.body.classList.remove('lock','menu')},
  toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(PP.t);PP.t=setTimeout(()=>t.classList.remove('show'),2200)},
  draw(){
    const c=PP.cart();$('#cnt').textContent=c.reduce((s,x)=>s+x.sl,0);
    $('#dBody').innerHTML=c.length?c.map(x=>`<div class="it"><img src="images/${x.hinh}" alt="${x.ten}"><div><b>${x.ten}</b>${x.sz?`<small style="display:block;color:var(--mu)">Size: ${x.sz}</small>`:''}${fmt(x.gia)}<br><span class="qt"><button data-q="${x.id}|-1|${x.sz||''}" aria-label="Giảm số lượng">−</button><span>${x.sl}</span><button data-q="${x.id}|1|${x.sz||''}" aria-label="Tăng số lượng">+</button></span><button class="rm" data-del="${x.id}|${x.sz||''}">Xóa</button></div></div>`).join(''):'<p style="text-align:center;color:#77706f;padding:40px 0">Giỏ hàng đang trống</p>';
    $('#dTotal').textContent=fmt(PP.total());
    if(window.onCart)onCart();
  }
};
/* ---- khung trang ---- */
const MENU=[['TRANG CHỦ','index.html'],['GIỚI THIỆU','gioi-thieu.html'],['SẢN PHẨM','san-pham.html',1],['TIN TỨC','tin-tuc.html'],['LIÊN HỆ','lien-he.html']];
const here=location.pathname.split('/').pop()||'index.html';
$('#pp-header').outerHTML=`<div class="ann">PHONG CÁCH RIÊNG — TỰ TIN THỂ HIỆN CHẤT CỦA BẠN</div>
<header class="hd"><button class="ico" id="mBtn" aria-label="Menu"><i class="fa-solid fa-bars"></i></button><a class="logo" href="index.html">pipihophop</a>
<nav class="nv"><button class="nv-x" data-close aria-label="Đóng menu">×</button>${MENU.map(m=>`<div><a href="${m[1]}" class="${m[1]==here?'on':''}">${m[0]}</a>${m[2]?`<div class="sub"><a href="san-pham.html">Tất cả</a>${Object.entries(LOAI).map(([k,v])=>`<a href="san-pham.html?loai=${encodeURIComponent(k)}">${v}</a>`).join('')}</div>`:''}</div>`).join('')}</nav>
<div class="acts"><button class="ico" id="sBtn" aria-label="Tìm kiếm"><i class="fa-solid fa-magnifying-glass"></i></button><button class="ico" id="uBtn" aria-label="Tài khoản"><i class="fa-regular fa-user"></i></button><button class="ico" id="cBtn" aria-label="Giỏ hàng"><i class="fa-solid fa-bag-shopping"></i><span id="cnt">0</span></button></div></header>
<div class="ov" id="sOv"><div class="box" id="sBox"><button class="x" data-close>×</button><input id="sIn" placeholder="Tìm sản phẩm..." autocomplete="off"><div class="sr" id="sRes"></div></div></div>
<div class="ov" id="qvOv"><div class="box" id="qv"></div></div>
<div class="ov" id="auth"><div class="box" id="login"><button class="x" data-close>×</button><h2>Đăng nhập</h2><form id="fL"><label>Tài khoản</label><input id="lTk"><label>Mật khẩu</label><input id="lMk" type="password"><button class="main">Đăng nhập</button></form><p>Chưa có tài khoản? <a href="#" data-sw="reg">Đăng ký ngay</a></p></div>
<div class="box" id="reg" style="display:none"><button class="x" data-close>×</button><h2>Đăng ký</h2><form id="fR"><label>Họ và tên</label><input id="rTen"><label>Tài khoản</label><input id="rTk"><label>Mật khẩu</label><input id="rMk" type="password"><label>Nhập lại mật khẩu</label><input id="rMk2" type="password"><label>Số điện thoại</label><input id="rSdt" type="tel"><button class="main">Tạo tài khoản</button></form><p>Đã có tài khoản? <a href="#" data-sw="login">Đăng nhập</a></p></div></div>
<aside class="dr" id="drawer"><div class="dh"><h3>Giỏ hàng</h3><button data-close>×</button></div><div class="db" id="dBody"></div><div class="df"><div class="sum"><span>Tạm tính</span><span id="dTotal">0₫</span></div><a class="btn" href="cart.html">Xem giỏ hàng &amp; thanh toán</a></div></aside>
<div class="toast" id="toast"></div><button id="top" aria-label="Lên đầu trang"><i class="fa-solid fa-chevron-up"></i></button>`;
$('#pp-footer').outerHTML=`<footer class="ft"><div class="fc"><div><h3>THÔNG TIN THƯƠNG HIỆU</h3><ul><li><a href="gioi-thieu.html">Về POPPOP</a></li><li><a href="tin-tuc.html">Tin tức &amp; Lookbook</a></li><li><a href="san-pham.html">Bộ sưu tập</a></li></ul></div><div><h3>CHÍNH SÁCH ĐỔI TRẢ</h3><ul><li>Chính sách đổi trả</li><li>Chính sách vận chuyển</li><li>Hướng dẫn chọn size</li></ul></div><div><h3>HỖ TRỢ KHÁCH HÀNG</h3><ul><li><a href="cart.html">Giỏ hàng</a></li><li><a href="tel:0961300246">Hotline: 0961300246</a></li><li><a href="lien-he.html">Liên hệ</a></li></ul></div><div><h3>HỆ THỐNG CỬA HÀNG</h3><ul><li><a href="lien-he.html#cuahang">Cơ sở chính</a></li><li><a href="lien-he.html#cuahang">Cơ sở 2</a></li><li><a href="lien-he.html#cuahang">Cơ sở liên kết</a></li></ul></div></div><div class="fs"><h3>POPPOP – THỜI TRANG &amp; PHỤ KIỆN</h3><p><b>Cơ sở chính:</b> 215 Nguyễn Văn Luông, Phường Bình Phú, TP. Hồ Chí Minh</p><p><b>Hotline:</b> <a href="tel:0961300246">0961300246</a> – <a href="tel:0964001080">0964001080</a></p><p><b>Cơ sở 2:</b> 7/10 ấp 1, Xã Nhà Bè, Thành phố Hồ Chí Minh</p><p><b>Cơ sở liên kết:</b> Số 45 Đường D10, Phường Thủ Dầu Một, TP. Hồ Chí Minh.</p><div class="so"><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="Youtube"><i class="fa-brands fa-youtube"></i></a><a href="tel:0961300246" aria-label="Điện thoại"><i class="fa-solid fa-phone-volume"></i></a><a href="#" aria-label="Tiktok"><i class="fa-brands fa-tiktok"></i></a><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a></div><p class="cp">© 2026 POPPOP. All rights reserved.</p></div></footer>`;
/* ---- sự kiện ---- */
document.addEventListener('click',e=>{
  if(e.target===document.body&&document.body.classList.contains('menu'))return PP.hide();
  const t=e.target.closest('button,a,.ov');if(!t)return;
  if(t.id=='mBtn'){document.body.classList.add('menu','lock');return}
  if(t.id=='cBtn')return PP.show('#drawer');
  if(t.id=='sBtn'){PP.show('#sOv');setTimeout(()=>$('#sIn').focus(),50);return}
  if(t.id=='uBtn'){const u=localStorage.pp_user;if(u&&confirm('Xin chào '+u+'! Bạn muốn đăng xuất?')){localStorage.removeItem('pp_user');PP.toast('Đã đăng xuất')}else if(!u){PP.show('#auth')}return}
  if(t.hasAttribute('data-close')||t.classList.contains('ov')&&e.target==t)return PP.hide();
  if(t.dataset.add){PP.add(t.dataset.add);if($('#qvOv').classList.contains('show'))$('#qvOv').classList.remove('show')}
  if(t.dataset.qv)PP.quick(t.dataset.qv);
  if(t.dataset.q){const[a,b,z]=t.dataset.q.split('|');PP.qty(a,+b,z||'')}
  if(t.dataset.del){const[a,z]=t.dataset.del.split('|');PP.del(a,z||'')}
  if(t.dataset.sw){e.preventDefault();$('#login').style.display=t.dataset.sw=='login'?'':'none';$('#reg').style.display=t.dataset.sw=='reg'?'':'none'}
  if(t.id=='top')scrollTo({top:0});
});
document.addEventListener('keydown',e=>{if(e.key=='Escape')PP.hide()});
document.addEventListener('scroll',()=>$('#top').classList.toggle('show',scrollY>500),{passive:true});
$$('.nv a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu','lock')));
$('#sIn').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();$('#sRes').innerHTML=q?ds.filter(p=>p.ten.toLowerCase().includes(q)).slice(0,6).map(p=>`<a href="detail.html?id=${p.id}"><img src="images/${p.hinh}" alt="${p.ten}"><span>${p.ten}<br><b>${fmt(p.gia)}</b></span></a>`).join('')||'<p>Không tìm thấy sản phẩm</p>':''});
$('#sIn').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.value.trim())location.href='san-pham.html?q='+encodeURIComponent(e.target.value.trim())});
PP.quick=id=>{const p=ds.find(x=>x.id==id);$('#qv').innerHTML=`<button class="x" data-close>×</button><img src="images/${p.hinh}" alt="${p.ten}" style="width:100%;aspect-ratio:4/5;object-fit:cover"><h3 style="font-size:16px">${p.ten}</h3><p class="pr" style="text-align:left">${fmt(p.gia)}</p><button class="btn" data-add="${p.id}">Thêm vào giỏ</button><p><a href="detail.html?id=${p.id}">hoặc Xem chi tiết</a></p>`;$('#qvOv').classList.add('show');document.body.classList.add('lock')};
/* đăng ký / đăng nhập (lưu localStorage) */
const U=()=>{try{return JSON.parse(localStorage.pp_users)||[]}catch(e){return[]}};
$('#fR').addEventListener('submit',e=>{e.preventDefault();const v=i=>$(i).value.trim(),a=v('#rTen'),b=v('#rTk'),m=$('#rMk').value,s=v('#rSdt');
  if(!a||!b||!m||!s)return alert('Vui lòng nhập đầy đủ thông tin!');if(m.length<6)return alert('Mật khẩu phải có ít nhất 6 ký tự!');
  if(m!==$('#rMk2').value)return alert('Mật khẩu nhập lại không khớp!');if(!/^[0-9]{10,11}$/.test(s))return alert('Số điện thoại phải gồm 10 hoặc 11 chữ số!');
  if(b.toLowerCase()=='admin'||U().some(x=>x.tk.toLowerCase()==b.toLowerCase()))return alert('Tài khoản này đã tồn tại!');
  localStorage.pp_users=JSON.stringify([...U(),{hoTen:a,tk:b,mk:m,sdt:s}]);alert('Đăng ký thành công! Mời bạn đăng nhập.');e.target.reset();$('#lTk').value=b;$('#login').style.display='';$('#reg').style.display='none'});
$('#fL').addEventListener('submit',e=>{e.preventDefault();const tk=$('#lTk').value.trim(),mk=$('#lMk').value;
  const u=[{hoTen:'Quản trị viên',tk:'admin',mk:'123456'},...U()].find(x=>x.tk.toLowerCase()==tk.toLowerCase()&&x.mk==mk);
  if(!u)return alert('Sai tài khoản hoặc mật khẩu!');localStorage.pp_user=u.hoTen;e.target.reset();PP.hide();PP.toast('Xin chào '+u.hoTen+'!')});
PP.draw();
