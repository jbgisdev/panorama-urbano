import { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Paper,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import useAuthStore from "../../../global/store/authStore";
/* import Logo from "../shared/logo/Logo"; */
import logo from "../../../images/logos/logo-panorama-1.png";
import { registrarActividadUsuario } from "../../../global/registerUserActivity";

export const LoginModal = ({ open, onClose, onLogin, error, loading }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const user = useAuthStore((state) => state.user);

  const logout = useAuthStore((state) => state.logout);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    let isValid = true;

    if (!username) {
      setUsernameError("El nombre de usuario es requerido");
      isValid = false;
    } else {
      setUsernameError("");
    }

    if (!password) {
      setPasswordError("La contraseña es requerida");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (isValid) {
      onLogin(username, password);
    }
  };

  const handleClose = () => {
    // Reset form when closing
    setUsername("");
    setPassword("");
    setUsernameError("");
    setPasswordError("");
    onClose();
  };

  return (
    <Modal
      open={open}
      maxWidth="lg"
      fullWidth
      onClose={(event, reason) => {
        if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
          handleClose();
        }
      }}
      aria-labelledby="login-modal-title"
      aria-describedby="login-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", sm: 400 },
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
        }}
        component={Paper}
        elevation={6}
      >
        {/* <Logo /> */}
        <div
          style={{ width: "100%", display: "flex", justifyContent: "center" }}
        >
          <img
            src={logo}
            alt=""
            style={{
              width: "50%",
            }}
          />
        </div>
        <Typography
          id="login-modal-title"
          variant="h6"
          component="h4"
          gutterBottom
          align="center"
        >
          {user ? "Cerrar sesión" : "Iniciar sesión"}
        </Typography>

        {user ? (
          <>
            <Typography variant="body1" sx={{ my: 3, textAlign: "center" }}>
              Estas seguro de cerrar sesión, {user ? <b>{user.usuario}</b> : ""}
              ?
            </Typography>

            <Box
              sx={{ mt: 3, display: "flex", justifyContent: "space-between" }}
            >
              <Button variant="outlined" onClick={handleClose}>
                Cancelar
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  logout();
                  registrarActividadUsuario({
                    accion: "LOGOUT",
                    usuario: `${user.nombre} (${user.usuario})`,
                    token: user.token,
                  });
                  handleClose();
                }}
              >
                Cerrar sesión
              </Button>
            </Box>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Nombre de usuario"
              name="username"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={!!usernameError}
              helperText={usernameError}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Contraseña"
              type={showPassword ? "text" : "password"}
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!passwordError}
              helperText={passwordError}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Typography variant="body2" gutterBottom color={"error"}>
              {error}
            </Typography>
            <Box
              sx={{ mt: 3, display: "flex", justifyContent: "space-between" }}
            >
              <Button
                variant="outlined"
                onClick={handleClose}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
              >
                Iniciar Sesión
              </Button>
            </Box>
          </form>
        )}
      </Box>
    </Modal>
  );
};
