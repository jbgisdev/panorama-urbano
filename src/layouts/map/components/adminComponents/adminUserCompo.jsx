import { Box, Grid, Modal } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import useAuthStore from "../../../../global/store/authStore";
import fetchWithAuth from "../../../../global/utils/refreshToken";

const fetchUsers = async (user) => {
  const url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/user/getUsers`;

  console.log("fetchUsers", user);

  /* if (!user && !user?.token) {
    return [];
  } */

  try {
    const response = await fetchWithAuth(url);
    console.log(response);

    /*  const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${user?.token}` },
    }); */
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

const AdminUserCompo = ({ open, setOpen }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [currentUser, setCurrentUser] = useState({});
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    console.log("adminuser", user);
    /* if (!user) {
      return;
    } */

    setSearchTerm("");
    setLoading(true);
    fetchUsers(user).then((data) => {
      setError(null)
      setUsuarios(data);
      setLoading(false);
    });
  }, [open]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    setLoading(true);
    if (searchTerm) {
      const fetchFilteredUsers = async () => {
        let url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/user/getUsers`;
        if (debouncedSearch) {
          url += `?search=${encodeURIComponent(debouncedSearch)}`;
        }
        try {
          const response = await fetchWithAuth(url);

          setUsuarios(response.data);
        } catch (error) {
          setUsuarios([]);
        }
        setLoading(false);
      };
      fetchFilteredUsers();
    } else {
      fetchUsers().then((data) => {
        setUsuarios(data);
        setLoading(false);
        setError(null);
      });
    }
  }, [debouncedSearch, open]);

  // Handler for search input
  const handleSearchInput = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleEdit = (user) => {
    // Lógica para editar usuario
    setCurrentUser(user);
    setShowCreateUserModal(true);
  };

  const handleDisabled = async (user) => {
    try {
      const url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/user/updateUser/${user.id}`;
      setLoading(true);

      await fetchWithAuth(url, {
        method: "PATCH",
        data: { estado: user.estado == "activo" ? "inactivo" : "activo" },
      });
      /* await axios.patch(url, {
        estado: user.estado == "activo" ? "inactivo" : "activo",
      }); */

      // Actualiza la lista de usuarios después de deshabilitar
      const data = await fetchUsers();
      setError(null);
      setUsuarios(data);
      setLoading(false);
    } catch (error) {
      console.error("Error disabling user:", error);
    }
  };

  const UserForm = ({ open, showCreateUserModal, current_user, setError }) => {
    const [userData, setUserData] = useState(current_user);

    const createUser = (data) => {
      setLoading(true);
      const url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/user/register`;
      axios
        .post(url, data)
        .then(async (response) => {
          fetchUsers().then((data) => {
            setUsuarios(data);
            setError(null);
          });
          // Aquí podrías actualizar la lista de usuarios
        })
        .catch((error) => {
          console.error("Error creando usuario:", error);
          setError(error.response.data.message)
        }).finally(() => {

          setLoading(false);
          setCurrentUser({});
          setUserData({});
          showCreateUserModal(false);
        });
    };

    const editUser = (data) => {
      setLoading(true);
      const url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/user/updateUser/${data.id}`;
      /* axios
        .patch(url, data) */
      fetchWithAuth(url, { method: "PATCH", data })
        .then(async (response) => {
          fetchUsers().then((data) => {
            setUsuarios(data); 
            setError(null);

          });
        })
        .catch((error) => {
          console.error("Error editando usuario:", error);
           setError(error.response.data.message)
        }).finally(() => {
          setLoading(false);
          showCreateUserModal(false);
        });
    };

    return (
      <Modal
        maxWidth="lg"
        fullWidth
        open={open}
        onClose={() => showCreateUserModal(false)}
        aria-labelledby="create-user-modal-title"
        aria-describedby="create-user-modal-description"
      >
        <Box
          maxWidth="lg"
          fullWidth
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            /*   width: "60%",
              height: "80%", */
            maxWidth: "lg",
            maxHeight: "lg",
            height: { lg: "80%", xs: "90%" },
            width: { lg: "80%", xs: "90%" },
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
          }}
        >
          {loading ? (
            <calcite-loader />
          ) : (
            <div style={{ padding: "1em", height: "100%" }}>
              <h5 id="create-user-modal-title">Crear Usuario</h5>
              <form
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1em",
                  height: "100%",
                }}
                onSubmit={(e) => {
                  e.preventDefault();

                  if (userData.rol === "-") {
                    return;
                  }
                  // Aquí puedes manejar el envío del formulario
                  if (current_user?.id) {
                    editUser(userData);
                  } else {
                    createUser(userData);
                  }
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    height: "100%",
                    padding: "1em",
                    gap: "1em",
                    overflowY: "auto",
                  }}
                >
                  <div>
                    Nombre
                    <calcite-input
                      name="nombre"
                      // required={current_user?.id ? null : true}
                      required
                      value={current_user?.nombre || ""}
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          nombre: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Apellidos
                    <calcite-input
                      name="apellidos"
                      value={current_user?.apellidos || ""}
                      required={current_user?.id ? null : true}
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          apellidos: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Email
                    <calcite-input
                      name="email"
                      value={current_user?.email || ""}
                      type="email"
                      required={current_user?.id ? null : true}
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          email: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Teléfono
                    <calcite-input
                      name="telefono"
                      value={current_user?.telefono || ""}
                      type="tel"
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          telefono: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Usuario
                    <calcite-input
                      name="usuario"
                      value={current_user?.usuario || ""}
                      //   required={current_user?.id ? null : true}
                      required
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          usuario: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Contraseña
                    <calcite-input
                      name="password"
                      type="password"
                      required={current_user?.id ? null : true}
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          password: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Dependencia
                    <calcite-input
                      name="dependencia"
                      value={current_user?.dependencia || ""}
                      onInput={(e) => {
                        setUserData({
                          ...userData,
                          dependencia: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div>
                    Rol
                    <calcite-select
                      name="rol"
                      status={userData.rol == "-" ? "invalid" : "idle"}
                      value={current_user?.rol || ""}
                      required={current_user?.id ? null : true}
                      onClick={(e) => {
                        setUserData({
                          ...userData,
                          rol: e.target.value,
                        });
                      }}
                    >
                      <calcite-option value="-">-</calcite-option>
                      <calcite-option value="funcionario">
                        Funcionario
                      </calcite-option>
                      <calcite-option value="admin">Admin</calcite-option>
                      <calcite-option value="nomenclatura">Nomenclatura</calcite-option>
                      <calcite-option value="estrato">Estrato</calcite-option>
                      {/*  <calcite-option value="entidad_externa">Entidad externa</calcite-option> */}
                    </calcite-select>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    display: "flex",

                    justifyContent: "flex-end",
                    gap: "1em",
                  }}
                >
                  <calcite-button
                    type="button"
                    appearance="outline"
                    onClick={() => {
                      setCurrentUser({});
                      setUserData({});
                      setShowCreateUserModal(false);
                    }}
                  >
                    Cancelar
                  </calcite-button>
                  <calcite-button type="submit" kind="brand">
                    {current_user?.id ? "Guardar" : "Crear"}
                  </calcite-button>
                </div>
              </form>
            </div>
          )}
        </Box>
      </Modal>
    );
  };

  return (
    <>
      <Modal maxWidth="lg" fullWidth open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            //            width: { xs: "90%", sm: 400 },
            maxWidth: "lg",
            maxHeight: "lg",
            height: { lg: "80%", xs: "90%" },
            width: { lg: "80%", xs: "90%" },

            /*    width: "90%",
             */

            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
          }}
        >
          {loading ? (
            <calcite-loader />
          ) : (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  padding: ".5em",
                  display: "flex",

                  gap: "0.2em",
                }}
              >
                <calcite-button
                  icon-start="plus"
                  kind="brand"
                  scale="s"
                  onClick={() => {
                    setShowCreateUserModal(true);
                  }}
                >
                  Añadir Usuario
                </calcite-button>
                <calcite-button
                  icon-start="x"
                  kind="brand"
                  appearance="outline"
                  scale="s"
                  onClick={() => {
                    setOpen(false);
                  }}
                ></calcite-button>
              </div>

              <div
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1em",
                }}
              >
                <h2>Gestión de Usuarios</h2>
                {error && <small style={{ color: 'red' }}>Error: {error}</small>}
                <span>Cantidad de usuarios: {usuarios.length}</span>
                <calcite-input
                  placeholder="Buscar usuario por nombre, email o rol"
                  clearable
                  value={searchTerm}
                  onInput={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                  onClick={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                ></calcite-input>
                {usuarios.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2em" }}>
                    <h2>No hay usuarios para mostrar.</h2>
                  </div>
                ) : (
                  <calcite-table
                    caption="Tabla de usuarios"
                    style={{ width: "100%", height: "100%", overflow: "auto" }}
                    scale="s"
                    selection-mode="none"
                    selection-display="top"
                    page-size={15}
                    striped
                  >
                    <calcite-table-row slot="table-header">
                      <calcite-table-header heading="ID"></calcite-table-header>
                      <calcite-table-header heading="Nombre"></calcite-table-header>

                      <calcite-table-header heading="Email"></calcite-table-header>
                      <calcite-table-header heading="Telefono"></calcite-table-header>
                      <calcite-table-header heading="Rol"></calcite-table-header>

                      <calcite-table-header heading="Estado"></calcite-table-header>
                      <calcite-table-header heading="Usuario"></calcite-table-header>
                      <calcite-table-header heading="Acciones"></calcite-table-header>
                    </calcite-table-row>
                    <>
                      {usuarios.map((user) => (
                        <calcite-table-row key={user.id}>
                          <calcite-table-cell>{user.id}</calcite-table-cell>
                          <calcite-table-cell>{user.nombre}</calcite-table-cell>
                          <calcite-table-cell>{user.email}</calcite-table-cell>
                          <calcite-table-cell>
                            {user.telefono}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            {`${user.rol}`.capitalize()}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            {`${user.estado}`.capitalize()}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            {user.usuario}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            <div
                              style={{
                                display: "flex",
                                width: "100%",
                                flexDirection: "row",
                                gap: "0.2em",
                              }}
                            >
                              <calcite-button
                                kind="brand"
                                scale="s"
                                onClick={() => handleEdit(user)}
                                title="Editar usuario"
                                icon-start="pencil"
                              ></calcite-button>
                              <div style={{ height: "0.2em" }}></div>
                              <calcite-button
                                kind={
                                  user.estado == "inactivo"
                                    ? "neutral"
                                    : "danger"
                                }
                                icon-start={
                                  user.estado == "inactivo" ? "check" : "x"
                                }
                                title={
                                  user.estado == "inactivo"
                                    ? "Habilitar usuario"
                                    : "Inhabilitar usuario"
                                }
                                scale="s"
                                onClick={() => handleDisabled(user)}
                              >
                                {/*   {user.estado == "inactivo"
                              ? "Habilitar"
                              : "Deshabilitar"} */}
                              </calcite-button>
                            </div>
                            {/*  <calcite-button
                  kind="neutral"
                  scale="s"
                  onClick={() => handleResetPassword(user)}
                >
                  Resetear Contraseña
                </calcite-button> */}
                          </calcite-table-cell>
                        </calcite-table-row>
                      ))}
                    </>
                  </calcite-table>
                )}
              </div>
            </>
          )}
        </Box>
      </Modal>

      <UserForm
        open={showCreateUserModal}
        showCreateUserModal={setShowCreateUserModal}
        current_user={currentUser}
        setError={setError}
      />
    </>
  );
};

export default AdminUserCompo;
