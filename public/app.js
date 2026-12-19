async function obtenerDoctores() {
  try {
    const contenedor = document.getElementById("doctores-container");
    if (!contenedor) return;

    const res = await fetch("/api/doctores");
    if (!res.ok) {
      throw new Error("Hubo un problema al conectar con la API");
    }
    const datos = await res.json();
    contenedor.innerHTML = "";

    datos.forEach((doc) => {
      contenedor.innerHTML += `
                <div class="doctor-card">
                    <img src="${doc.foto_perfil}" class="avatar-sm">
                    <div class="info-sm">
                        <span class="badge">${doc.especialidad}</span> 
                        <h3>${doc.nombre} ${doc.apellido_pat}</h3>
                        <p>${doc.ubicacion_principal} || México </p>
                        <p>${doc.promedio_calif}</p>
                        <button class="btn-agendar">Agendar</button>
                    </div>
                </div>
            `;
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

obtenerDoctores();

document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form"); //+Tomamos posesion del elemento por su id

  if (!searchForm) return;
  const inputEspecialidad = document.getElementById("input-especialidad");
  const inputUbicacion = document.getElementById("input-ubicacion");
  const doctoresContainer = document.getElementById("doctores-container");

  searchForm.addEventListener("submit", async (e) => {
    e.preventDefault(); //+Evitamos que la página se recargue al darle click al botón
    const especialidad = inputEspecialidad.value.trim(); //+Con esto tomamos el valor que se introdujo en el input y se limpia
    const ubicacion = inputUbicacion.value.trim(); //+Con esto tomamos el valor que se introdujo en el input y se limpia

    try {
      const res = await fetch(
        `/api/doctores/buscar?especialidad=${encodeURIComponent(especialidad)}&ubicacion=${encodeURIComponent(ubicacion)}&pagina=1`,
      ); //+Este
      //+Se encarga de esperar la respuesta del servidor
      if (!res.ok) {
        throw new Error("Hubo problema al conectar con la API");
      }
      const datos = await res.json(); //+Este se encarga de esperar al navegador de que lea y procese los datos
      doctoresContainer.innerHTML = "";

      if (datos.doctores.length === 0) {
        //+En caso que no haya coincidencias
        doctoresContainer.innerHTML =
          "<h2>Lo sentimos, no hay coincidencias</h2>";
      }

      datos.doctores.forEach((doc) => {
        doctoresContainer.innerHTML += `
                    <div class="doctor-card">
                    <img src="${doc.foto_perfil}" class="avatar-sm">
                    <div class="info-sm">
                        <span class="badge">${doc.especialidad}</span> 
                        <h3>${doc.nombre} ${doc.apellido_pat}</h3>
                        <p>${doc.ubicacion_principal} || México </p>
                        <p>${doc.promedio_calif}</p>
                        <button class="btn-agendar">Agendar</button>
                    </div>
                </div>
                `;
      });
    } catch (error) {
      console.error("Error: ", error);
    }
  });
});

//******* Función para captar el envío del formulario de registro de usuarios          ************/

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const datosUsuarios = {
        nombre: document.querySelector('input[name="nombre"]').value,
        apellidoPat: document.querySelector('input[name="apellido_pat"]').value,
        apellidoMat: document.querySelector('input[name="apellido_mat"]').value,
        celular: document.querySelector('input[name="cel"]').value,
        correo: document.querySelector('input[name="correo_e"]').value,
        contraseña: document.querySelector('input[name="contraseña"]').value,
        contraseñaConfirmacion: document.querySelector(
          'input[name="contraseña_confirmacion"]',
        ).value,
      };
      console.log("Datos a enviar: ", datosUsuarios)
      try {
        if (datosUsuarios.contraseña !== datosUsuarios.contraseñaConfirmacion) {
          Swal.fire({
            icon: "error",
            title: "¡Atención!",
            text: "Las contraseñas no coinciden. Favor de verificar",
            confirmButtonColor: "#3085d6",
            customClass: {
              // title: "some-test" Se puede usar esta clase personalizada
            },
          });
          console.log("Las contraseñas no coinciden");
          return;
        }
        const res = await fetch("/api/v1/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datosUsuarios),
        });

        if (res.status === 500) {
          Swal.fire({
            icon: "warning",
            title: "Correo ya registrado",
            text: "Este correo ya esta asociado a otra cuenta. Por favor, intenta con otro correo o inicia sesión",
            confirmButtonColor: "#3085d6",
            returnFocus: false,
            customClass: {
              // title: "some-test" Se puede usar esta clase personalizada
            },
          }).then(() => {
            const inputCorreo = document.querySelector(
              'input[name="correo_e"]',
            );
            inputCorreo.focus();
            inputCorreo.select();
            console.log("Nuevos datos: ", datosUsuarios)
          });

          return;
        }
        if (!res.ok) {
          throw new Error(
            "Hubo un problema al registrar el usuario en el servidor",
          );
        }

        const result = await res.json();
        console.log("Respuesta exitosa de la API: ", result);

        registerForm.reset();

        Swal.fire({
          icon: "success",
          title: "¡Bienvenid@!",
          text: "Ya eres parte de Agenda Clínica. Ahora puedes iniciar sesión",
          confirmButtonColor: "#3085d6",
          customClass: {
            // title: "some-test" Se puede usar esta clase personalizada
          },
        }).then(() => {
          window.location.href = "index.html"
        });

        registerForm.reset();
        // alert("¡Registro exitoso! Bienvenid@")
      } catch (error) {
        console.error("Error en el registro: ", error);
      }
    });
  }
});


//******* Función para captar el envío del formulario del registro de doctores         ************/

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form-doctores");

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const datosUsuarios = {
        nombre: document.querySelector('input[name="nombre"]').value,
        apellido_pat: document.querySelector('input[name="apellido_pat"]').value,
        apellido_mat: document.querySelector('input[name="apellido_mat"]').value,
        ced_prof: document.querySelector('input[name="ced_prof"]').value,
        especialidad: document.querySelector('input[name="especialidad"]').value,
        celular: document.querySelector('input[name="celular"]').value,
        email: document.querySelector('input[name="email"]').value,
        ubicacion_principal: document.querySelector('input[name="ubicacion_principal"]').value,
        contraseña: document.querySelector('input[name="contraseña"]').value
      };
      console.log("Datos a enviar: ", datosUsuarios)
      try {
        // if (datosUsuarios.contraseña !== datosUsuarios.contraseñaConfirmacion) {
        //   Swal.fire({
        //     icon: "error",
        //     title: "¡Atención!",
        //     text: "Las contraseñas no coinciden. Favor de verificar",
        //     confirmButtonColor: "#3085d6",
        //     customClass: {
        //       // title: "some-test" Se puede usar esta clase personalizada
        //     },
        //   });
        //   console.log("Las contraseñas no coinciden");
        //   return;
        // }
        const res = await fetch("/api/v1/auth/register-doctor", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datosUsuarios),
        });

        if (res.status === 500) {
          Swal.fire({
            icon: "warning",
            title: "Correo ya registrado",
            text: "Este correo ya esta asociado a otra cuenta. Por favor, intenta con otro correo o inicia sesión",
            confirmButtonColor: "#3085d6",
            returnFocus: false,
            customClass: {
              // title: "some-test" Se puede usar esta clase personalizada
            },
          }).then(() => {
            const inputCorreo = document.querySelector(
              'input[name="email"]',
            );
            inputCorreo.focus();
            inputCorreo.select();
            console.log("Nuevos datos: ", datosUsuarios)
          });

          return;
        }
        if (!res.ok) {
          throw new Error(
            "Hubo un problema al registrar el usuario en el servidor",
          );
        }

        const result = await res.json();
        console.log("Respuesta exitosa de la API: ", result);

        registerForm.reset();

        Swal.fire({
          icon: "success",
          title: "¡Bienvenido!",
          text: "Ya eres parte de Agenda Clínica",
          confirmButtonColor: "#3085d6",
          customClass: {
            // title: "some-test" Se puede usar esta clase personalizada
          },
        });

        registerForm.reset();
        // alert("¡Registro exitoso! Bienvenid@")
      } catch (error) {
        console.error("Error en el registro: ", error);
      }
    });
  }
});

//******* Función para hacer el login     ************/

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("lgn-form");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      console.log("Hello")
      e.preventDefault();

      const datosLogin = {
        email: document.querySelector('input[name="loginEmail"]').value,
        password: document.querySelector('input[name="loginPassword"]').value
      };
      console.log(`El correo: ${datosLogin.email} se usará para iniciar sesión`);
      try {
        const res = await fetch("/api/v1/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datosLogin),
        });
        if (res.status === 500) {
          console.log("Correo registrado");
        }
        if (!res.ok) {
          throw new Error ("Hubo un problema al intentar hacer el login")
        }
        const result = await res.json()
        console.log("Login exitoso en el API: ", result)
      }
      catch(error) {
        console.error("Error en el registro: ", error)
      }
    })
  }
})



//******* Función para conectar FullCalendar     ************/

document.addEventListener("DOMContentLoaded", function () {
  var calendarEl = document.getElementById("calendar");
  
  
  const doctorId = 108; 

  var calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "timeGridWeek",
    locale: 'es',
    headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
  
    events: `/api/v1/citas/doctor/${doctorId}`
  });
  
  calendar.render();
});