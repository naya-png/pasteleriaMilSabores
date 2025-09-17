/* -------------------------
  Storage & util
   ------------------------- */
const KEY_USUARIOS = "pm_usuarios_v1";
const KEY_SESION = "pm_sesion_usuario_v1";

function guardarUsuarios(obj){ localStorage.setItem(KEY_USUARIOS, JSON.stringify(obj||{})); }
function leerUsuarios(){ return JSON.parse(localStorage.getItem(KEY_USUARIOS) || "{}"); }
function guardarSesion(email){ localStorage.setItem(KEY_SESION, email || ""); }
function leerSesion(){ return localStorage.getItem(KEY_SESION) || ""; }
function hoyISO(){ const d=new Date(); return d.toISOString().slice(0,10); }
function edadDesdeDOB(dobIso){ if(!dobIso) return 0; const hoy=new Date(); const dob=new Date(dobIso); let edad=hoy.getFullYear()-dob.getFullYear(); const m=hoy.getMonth()-dob.getMonth(); if(m<0 || (m===0 && hoy.getDate()<dob.getDate())) edad--; return edad; }
function clp(n){ return n.toLocaleString("es-CL"); }

/* -------------------------
  Catalogo de productos
   ------------------------- */
const productos = [
  { id: 1, 
    codigo: "TC001", 
    categoria: "Tortas Cuadradas", 
    tipo: "cuadrada", 
    nombre: "Torta Cuadrada de Chocolate", 
    imagen:"./common/Imagenes/torta chocolate.png", 
    descripcion: "Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.", precio: 45000 
  },

  { id: 2, 
    codigo: "TC002", 
    categoria: "Tortas Cuadradas", 
    tipo: "cuadrada", 
    nombre: "Torta Cuadrada de Frutas", 
    imagen:"./common/Imagenes/torta de fruta.png", 
    descripcion:" Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.", 
    precio: 50000 
  },

  { id: 3, 
    codigo: "TT001", 
    categoria: "Tortas Circulares", 
    tipo: "circular", 
    nombre: "Torta Circular de Vainilla",
    imagen:"./common/Imagenes/torta vainilla.png",
    descripcion:"Bizcocho de vainilla clásico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasión.", 
    precio: 40000 
  },

  { id: 4, 
    codigo: "TT002", 
    categoria: "Tortas Circulares", 
    tipo: "circular", 
    nombre: "Torta Circular de Manjar", 
    imagen:"./common/Imagenes/torta de manjar.png",
    descripcion:"Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos. ",
    precio: 42000 
  },

  { id: 5, 
    codigo: "PI001", 
    categoria: "Postres Individuales", 
    tipo: "otro", 
    nombre: "Mousse de Chocolate",
    imagen:"./common/Imagenes/mouse.png",
    descripcion:"Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.", 
    precio: 5000 
  },

  { id: 6, 
    codigo: "PI002", 
    categoria: "Postres Individuales", 
    tipo: "otro", 
    nombre: "Tiramisú Clásico",
    imagen:"./common/Imagenes/tiramisu clasico.png",
    descripcion:"Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.", 
    precio: 5500 
  },

  { id: 7, 
    codigo: "PSA001", 
    categoria: "Productos Sin Azúcar", 
    tipo: "otro", 
    nombre: "Torta Sin Azúcar de Naranja",
    imagen:"./common/Imagenes/torta naranja.png",
    descripcion:"Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables. ", 
    precio: 48000 
  },

  { id: 8, 
    codigo: "PSA002", 
    categoria: "Productos Sin Azúcar",
    tipo: "otro", 
    nombre: "Cheesecake Sin Azúcar",
    imagen:"./common/Imagenes/cheescake.png",
    descripcion:" Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.", 
    precio: 47000 
  },

  { id: 9, 
    codigo: "PT001", 
    categoria: "Pastelería Tradicional", 
    tipo: "otro", 
    nombre: "Empanada de Manzana",
    imagen:"./common/Imagenes/empanada de manzana.png",
    descripcion:"Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda", 
    precio: 3000 
  },

  { id: 10, 
    codigo: "PT002", 
    categoria: "Pastelería Tradicional", 
    tipo: "otro", 
    nombre: "Tarta de Santiago", 
    imagen:"./common/Imagenes/tarta de santiago.png",
    descripcion:" Tradicional tarta española hecha con almendras, azúcar, y huevos, una delicia para los amantes de los postres clásicos", 
    precio: 6000 
  },

  { id: 11,
     codigo: "PG001", 
     categoria: "Productos Sin Gluten", 
     tipo: "otro", 
     nombre: "Brownie Sin Gluten",
     imagen:"./common/Imagenes/sin gluten.png",
     descripcion:"  Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor. ", 
     precio: 4000 
    },

  { id: 12, 
    codigo: "PG002", 
    categoria: "Productos Sin Gluten", 
    tipo: "otro", 
    nombre: "Pan Sin Gluten",
    imagen:"./common/Imagenes/pan sin gluten.png",
    descripcion:"  Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.", 
    precio: 3500 
  },

  { id: 13, 
    codigo: "PV001", 
    categoria: "Productos Vegana", 
    tipo: "otro", 
    nombre: "Torta Vegana de Chocolate",
    imagen:"./common/Imagenes/choco vegano.png",
    descripcion:" Torta de chocolate húmeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos. ", 
    precio: 50000 
  },

  { id: 14, 
    codigo: "PV002", 
    categoria: "Productos Vegana", 
    tipo: "otro", 
    nombre: "Galletas Veganas de Avena",
    imagen:"./common/Imagenes/galleta vegana.png",
    descripcion:"  Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.", 
    precio: 4500 
  },

  { id: 15, 
    codigo: "TE001", 
    categoria: "Tortas Especiales", 
    tipo: "otro", nombre: "Torta Especial de Cumpleaños",
    imagen:"./common/Imagenes/cumple colorido.png",
    descripcion:"  Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos. ", 
    precio: 55000 
  },

  { id: 16, 
    codigo: "TE002", 
    categoria: "Tortas Especiales", 
    tipo: "otro", 
    nombre: "Torta Especial de Boda",
    imagen:"./common/Imagenes/boda.png",
    descripcion:" : Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda. ", 
    precio: 60000 
  }
];


const KEY_CARRITO = "pm_carrito_v1";
let carrito = JSON.parse(localStorage.getItem(KEY_CARRITO) || "[]"); // items: { uid, productoId, nombre, cantidad, tamano, mensaje, precioBase, precioFinal }

function guardarCarrito(){ localStorage.setItem(KEY_CARRITO, JSON.stringify(carrito)); }
let usuarioActivo = null;

/* -------------------------
  Init
   ------------------------- */
document.addEventListener("DOMContentLoaded", ()=>{
  document.querySelectorAll('input[type="date"]').forEach(i => { i.max = hoyISO(); });
  if (document.getElementById("catalogo")) renderCatalogo(productos);
  restaurarSesion();
  actualizarUI();
  seedDemoIfEmpty();
  if (document.getElementById("lista-carrito")) renderCarrito();
});

/* -------------------------
  Render catálogo & filtros
   ------------------------- */
function renderCatalogo(lista) {
  const div = document.getElementById("catalogo");
  if (!div) return;
  div.innerHTML = "";
  (lista || productos).forEach(p => {
    const card = document.createElement("div");
    card.className = "col-md-6 mb-3";
    card.innerHTML = `
      <div class="card p-3 h-100">
        <img src="${p.imagen}" class="card-img-top mb-2 img-fluid" style="max-width: 290px; max-height: 200px; object-fit: contain; "alt="${p.nombre}">
        <div class="d-flex justify-content-between">
          <div>
            <div><span class="categoria-badge">${p.categoria}</span></div>
            <h6 class="mb-1">${p.nombre}</h6>
            <div class="small-note">Código: ${p.codigo} · Tipo: ${p.tipo}</div>
            <p class="mt-2 mb-1">${p.descripcion}</p>
            <div class="mt-2"><strong>$${clp(p.precio)}</strong></div>
          </div>
          <div class="text-end">
            <button class="btn btn-sm mb-2 btn-personalizar" onclick="abrirPersonalizar(${p.id})">Personalizar</button>
            <button class="btn btn-sm btn-agregar" onclick="agregarSimple(${p.id})">Agregar rápido</button>
          </div>
        </div>
      </div>
    `;
    div.appendChild(card);
  });
}

function aplicarFiltros(){
  const q = document.getElementById("buscar").value.trim().toLowerCase();
  const cat = document.getElementById("filtro-categoria").value;
  const tipo = document.getElementById("filtro-tipo").value;

  const res = productos.filter(p => {
    if(cat !== "todas" && p.categoria !== cat) return false;
    if(tipo !== "todos" && p.tipo !== tipo) return false;
    if(q && !p.nombre.toLowerCase().includes(q) && !p.codigo.toLowerCase().includes(q)) return false;
    return true;
  });
  renderCatalogo(res);
}

function resetFiltros(){
  document.getElementById("buscar").value = "";
  document.getElementById("filtro-categoria").value = "todas";
  document.getElementById("filtro-tipo").value = "todos";
  renderCatalogo(productos);
}

/* -------------------------
  Personalización modal
   ------------------------- */
let modalPersonalizar;
function abrirPersonalizar(productoId){
  const p = productos.find(x=>x.id===productoId);
  if(!p) return;
  modalPersonalizar = new bootstrap.Modal(document.getElementById('modalPersonalizar'));
  document.getElementById("personalizar-id").value = productoId;
  document.getElementById("personalizar-tamano").value = "pequeño";
  document.getElementById("personalizar-mensaje").value = "";
  document.getElementById("personalizar-cantidad").value = 1;
  modalPersonalizar.show();
}

function confirmarPersonalizacion(){
  const productoId = parseInt(document.getElementById("personalizar-id").value);
  const tamano = document.getElementById("personalizar-tamano").value;
  const mensaje = document.getElementById("personalizar-mensaje").value.trim();
  const cantidad = parseInt(document.getElementById("personalizar-cantidad").value) || 1;
  
  const p = productos.find(x=>x.id===productoId);
  if(!p) return;
  
  let multiplicador = 1;
  if(tamano === "mediano") multiplicador = 1.3;
  else if(tamano === "grande") multiplicador = 1.6;
  
  const precioBase = Math.round(p.precio * multiplicador);
  let precioFinal = precioBase;
  
  // Aplicar descuento del usuario
  if(usuarioActivo && usuarioActivo.descuento > 0){
    precioFinal = Math.round(precioBase * (1 - usuarioActivo.descuento / 100));
  }
  
  const uid = Date.now() + Math.random();
  const item = {
    uid,
    productoId,
    nombre: p.nombre,
    cantidad,
    tamano,
    mensaje,
    precioBase,
    precioFinal
  };
  
  carrito.push(item);
  guardarCarrito();
  renderCarrito();
  modalPersonalizar.hide();
  alert("Producto agregado al carrito: " + p.nombre);
}

function agregarSimple(productoId){
  const p = productos.find(x=>x.id===productoId);
  if(!p) return;
  
  let precioFinal = p.precio;
  
  // Aplicar descuento del usuario
  if(usuarioActivo && usuarioActivo.descuento > 0){
    precioFinal = Math.round(p.precio * (1 - usuarioActivo.descuento / 100));
  }
  
  const uid = Date.now() + Math.random();
  const item = {
    uid,
    productoId,
    nombre: p.nombre,
    cantidad: 1,
    tamano: "pequeño",
    mensaje: "",
    precioBase: p.precio,
    precioFinal
  };
  
  carrito.push(item);
  guardarCarrito();
  renderCarrito();
  alert("Producto agregado al carrito: " + p.nombre);
}

/* -------------------------
  Carrito
   ------------------------- */
function renderCarrito(){
  const lista = document.getElementById("lista-carrito");
  if (!lista) return;
  
  lista.innerHTML = "";
  
  let subtotal = 0;
  let descuentoTotal = 0;
  
  carrito.forEach(item => {
    const itemSubtotal = item.precioFinal * item.cantidad;
    const itemDescuento = (item.precioBase - item.precioFinal) * item.cantidad;
    subtotal += itemSubtotal;
    descuentoTotal += itemDescuento;
    
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <strong>${item.nombre}</strong><br>
        <small>${item.tamano}${item.mensaje ? ' · "' + item.mensaje + '"' : ''}</small><br>
        <small>$${clp(item.precioFinal)} × ${item.cantidad} = $${clp(item.precioFinal * item.cantidad)}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-outline-secondary me-1" onclick="cambiarCantidad('${item.uid}', -1)">-</button>
        <span class="me-1">${item.cantidad}</span>
        <button class="btn btn-sm btn-outline-secondary me-2" onclick="cambiarCantidad('${item.uid}', 1)">+</button>
        <button class="btn btn-sm btn-danger" onclick="removerItem('${item.uid}')">×</button>
      </div>
    `;
    lista.appendChild(li);
  });
  
  if (document.getElementById("subtotal")) document.getElementById("subtotal").innerText = "$" + clp(subtotal);
  if (document.getElementById("descuento-monto")) document.getElementById("descuento-monto").innerText = "$" + clp(descuentoTotal);
  if (document.getElementById("total")) document.getElementById("total").innerText = "$" + clp(subtotal);
  
  // Mostrar aviso de cumpleaños si aplica
  const avisoCumple = document.getElementById("aviso-cumple");
  if(usuarioActivo && usuarioActivo.regaloCumple && carrito.length > 0){
    const dob = usuarioActivo.dob;
    if(dob){
      const hoy = new Date();
      const dobDate = new Date(dob);
      if(hoy.getDate() === dobDate.getDate() && hoy.getMonth() === dobDate.getMonth()){
        avisoCumple.style.display = "block";
        avisoCumple.innerText = "¡Feliz cumpleaños! Tu torta más barata es gratis.";
      } else {
        avisoCumple.style.display = "none";
      }
    }
  } else if (avisoCumple) {
    avisoCumple.style.display = "none";
  }
}

function cambiarCantidad(uid, delta){
  const item = carrito.find(x => x.uid == uid);
  if(!item) return;
  item.cantidad += delta;
  if(item.cantidad <= 0) {
    removerItem(uid);
  } else {
    guardarCarrito();
    renderCarrito();
  }
}

function removerItem(uid){
  carrito = carrito.filter(x => x.uid != uid);
  guardarCarrito();
  renderCarrito();
}

function limpiarCarrito(){
  carrito = [];
  guardarCarrito();
  renderCarrito();
}

/* -------------------------
  Registro & Login
   ------------------------- */
function registrarUsuario(){
  const nombre = document.getElementById("reg-nombre").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const pass = document.getElementById("reg-pass").value;
  const dob = document.getElementById("reg-dob").value;
  const codigo = document.getElementById("reg-codigo").value.trim().toUpperCase();

  // reset errores
  document.getElementById("err-reg-nombre").style.display="none";
  document.getElementById("err-reg-nombre-vacio").style.display="none";
  document.getElementById("err-reg-email").style.display="none";
  document.getElementById("err-reg-pass").style.display="none";
  document.getElementById("err-reg-dob").style.display="none";

  if(nombre === "") { document.getElementById("err-reg-nombre-vacio").style.display="block"; return; }
  if(!/^[a-zA-Z\s]+$/.test(nombre)) { document.getElementById("err-reg-nombre").style.display="block"; return; }
  if(!/^\S+@\S+\.\S+$/.test(email)) { document.getElementById("err-reg-email").style.display="block"; return; }
  if(pass.length < 6) { document.getElementById("err-reg-pass").style.display="block"; return; }
  if(!dob) { document.getElementById("err-reg-dob").style.display="block"; return; }

  const usuarios = leerUsuarios();
  if(usuarios[email]) { document.getElementById("err-reg-email").innerText = "Correo ya registrado"; document.getElementById("err-reg-email").style.display="block"; return; }

  const edad = edadDesdeDOB(dob);
  let descuento=0;
  let regaloCumple=false;
  if(edad >= 50) descuento = 50;
  if(codigo === "FELICES50") descuento = Math.max(descuento,10);
  if(email.endsWith("@duocuc.cl")) regaloCumple = true;

  const usuario = { nombre, email, pass, dob, edad, codigo, descuento, regaloCumple, creado: hoyISO() };
  usuarios[email] = usuario;
  guardarUsuarios(usuarios);
  guardarSesion(email);
  usuarioActivo = usuario;
  carrito=[];
  guardarCarrito();
  actualizarUI();
  alert(`Registro OK. Descuento: ${descuento}% ${regaloCumple ? '· Torta gratis en cumpleaños' : ''}`);
}

function login(){
  const email = document.getElementById("log-email").value.trim().toLowerCase();
  const pass = document.getElementById("log-pass").value;
  document.getElementById("err-login").style.display="none";
  const usuarios = leerUsuarios();
  const u = usuarios[email];
  if(!u || u.pass !== pass) { document.getElementById("err-login").style.display="block"; return; }
  guardarSesion(email);
  usuarioActivo = u;
  carrito = [];
  guardarCarrito();
  actualizarUI();
  alert("Login exitoso! Bienvenido " + u.nombre);
}

function restaurarSesion(){
  const email = leerSesion();
  if(!email) return;
  const usuarios = leerUsuarios();
  if(usuarios[email]) usuarioActivo = usuarios[email];
}

function guardarPerfil(){
  if(!usuarioActivo) return alert("Inicia sesión");
  const usuarios = leerUsuarios();
  const oldEmail = usuarioActivo.email;

  const nombre = document.getElementById("perfil-nombre").value.trim();
  const email = document.getElementById("perfil-email").value.trim().toLowerCase();
  const dob = document.getElementById("perfil-dob").value;
  const codigo = document.getElementById("perfil-codigo").value.trim().toUpperCase();
  if(!/^[a-zA-Z\s]+$/.test(nombre)) return alert("Nombre inválido"); //regex Nombre
  if(!/^\S+@\S+\.\S+$/.test(email)) return alert("Email inválido"); // regex Email
  if(!dob) return alert("Fecha inválida");

  let descuento=0;
  const edad = edadDesdeDOB(dob);
  if(edad >= 50) descuento = 50;
  if(codigo === "FELICES50") descuento = Math.max(descuento,10);
  const regaloCumple = email.endsWith("@duocuc.cl");

  const usuario = {...usuarioActivo, nombre, email, dob, edad, codigo, descuento, regaloCumple };
  if(email !== oldEmail && leerUsuarios()[email]) return alert("Email en uso");

  const usuariosObj = leerUsuarios();
  if(email !== oldEmail) delete usuariosObj[oldEmail];
  usuariosObj[email] = usuario;
  guardarUsuarios(usuariosObj);
  guardarSesion(email);
  usuarioActivo = usuario;
  alert("Perfil actualizado");
  actualizarUI();
}

/* -------------------------
  Checkout / Boleta
   ------------------------- */
function abrirCheckout(){
  if(carrito.length === 0) return alert("Carrito vacío");
  
  let contenido = `<p><strong>Cliente:</strong> ${usuarioActivo ? usuarioActivo.nombre : 'Invitado'}</p>`;
  contenido += `<hr><table class="table"><thead><tr><th>Producto</th><th>Detalle</th><th>Unit</th><th>Cantidad</th><th>Subtotal</th></tr></thead><tbody>`;
  let subtotal = 0;
  carrito.forEach(it => {
    const itemSubtotal = it.precioFinal * it.cantidad;
    subtotal += itemSubtotal;
    contenido += `<tr><td>${it.nombre}</td><td>${it.tamano}${it.mensaje? ' · "'+it.mensaje+'"':''}</td><td>$${clp(it.precioFinal)}</td><td>${it.cantidad}</td><td>$${clp(itemSubtotal)}</td></tr>`;
  });
  const impuesto = Math.round(subtotal * 0.19); // IVA ejemplo
  const total = subtotal + impuesto;
  contenido += `</tbody></table><div><strong>Subtotal:</strong> $${clp(subtotal)}</div><div><strong>IVA (19%):</strong> $${clp(impuesto)}</div><div><strong>Total:</strong> $${clp(total)}</div>`;

  document.getElementById("contenido-boleta").innerHTML = contenido;
  const boletaModal = new bootstrap.Modal(document.getElementById('modalBoleta'));
  boletaModal.show();
}

function confirmarPedido(){
  const numero = 'PM' + Date.now().toString().slice(-6);
  const tracking = 'TR' + Math.floor(Math.random()*900000 + 100000);

  // aplicar torta gratis si cumple y hoy es su día (se quita item más barato)
  if(usuarioActivo && usuarioActivo.regaloCumple){
    const dob = usuarioActivo.dob;
    if(dob){
      const hoy = new Date();
      const dobDate = new Date(dob);
      if(hoy.getDate() === dobDate.getDate() && hoy.getMonth() === dobDate.getMonth()){
        let minIndex = -1;
        let minVal = Infinity;
        carrito.forEach((it,idx) => {
          const val = it.precioFinal * it.cantidad;
          if(val < minVal){ minVal = val; minIndex = idx; }
        });
        if(minIndex !== -1){
          carrito[minIndex].aplicadoCumple = true;
        }
      }
    }
  }

  // cerrar modal
  const bs = bootstrap.Modal.getInstance(document.getElementById('modalBoleta'));
  if(bs) bs.hide();

  // reset carrito
  carrito = [];
  guardarCarrito();
  renderCarrito();

  alert(`Pedido confirmado. Número: ${numero}\nTracking: ${tracking}`);
}

/* -------------------------
  UI global
   ------------------------- */
function actualizarUI(){
  const btnLogout = document.getElementById("btn-logout");
  const bienvenida = document.getElementById("bienvenida");
  const btnAbrirLogin = document.getElementById("btn-abrir-login");
  const btnAbrirRegistro = document.getElementById("btn-abrir-registro");

  if(usuarioActivo){
    if (btnLogout) btnLogout.classList.remove("d-none");
    if (btnAbrirLogin) btnAbrirLogin.classList.add("d-none");
    if (btnAbrirRegistro) btnAbrirRegistro.classList.add("d-none");
    if (bienvenida) bienvenida.innerText = `Hola, ${usuarioActivo.nombre}`;
    if (document.getElementById("perfil-nombre")) document.getElementById("perfil-nombre").value = usuarioActivo.nombre;
    if (document.getElementById("perfil-email")) document.getElementById("perfil-email").value = usuarioActivo.email;
    if (document.getElementById("perfil-dob")) document.getElementById("perfil-dob").value = usuarioActivo.dob || "";
    if (document.getElementById("perfil-codigo")) document.getElementById("perfil-codigo").value = usuarioActivo.codigo || "";
  } else {
    if (btnLogout) btnLogout.classList.add("d-none");
    if (btnAbrirLogin) btnAbrirLogin.classList.remove("d-none");
    if (btnAbrirRegistro) btnAbrirRegistro.classList.remove("d-none");
    if (bienvenida) bienvenida.innerText = "";
  }
  
  // Manejar el logout en todas las páginas
  const btnLogout2 = document.getElementById("btn-logout");
  if (btnLogout2) {
    btnLogout2.onclick = () => {
      guardarSesion("");
      usuarioActivo = null;
      carrito = [];
      guardarCarrito();
      // Redirigir al index principal después del logout
      window.location.href = './index.html';
    };
  }
}

/* -------------------------
  Demo seed
   ------------------------- */
function seedDemoIfEmpty(){
  const usuarios = leerUsuarios();
  if(Object.keys(usuarios).length === 0){
    const demo = { "juan@example.com": { nombre:"Juan Demo", email:"juan@example.com", pass:"123456", dob:"1970-09-10", edad: edadDesdeDOB("1970-09-10"), codigo:"", descuento:50, regaloCumple:false, creado: hoyISO() } };
    guardarUsuarios(demo);
  }
  restaurarSesion();
}

/* -------------------------
  Exponer funciones al scope global
   ------------------------- */
window.aplicarFiltros = aplicarFiltros;
window.resetFiltros = resetFiltros;
window.abrirPersonalizar = abrirPersonalizar;
window.agregarSimple = agregarSimple;
window.renderCarrito = renderCarrito;
window.limpiarCarrito = limpiarCarrito;
window.abrirCheckout = abrirCheckout;
window.confirmarPersonalizacion = confirmarPersonalizacion;
window.confirmarPedido = confirmarPedido;
window.cambiarCantidad = cambiarCantidad;
window.removerItem = removerItem;
window.guardarPerfil = guardarPerfil;
window.registrarUsuario = registrarUsuario;
window.login = login;
window.renderCatalogo = renderCatalogo;
window.productos = productos;
window.restaurarSesion = restaurarSesion;
window.actualizarUI = actualizarUI;
window.seedDemoIfEmpty = seedDemoIfEmpty;

