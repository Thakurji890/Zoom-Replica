import { useContext, useState } from "react";
import { Button, Box, TextField } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";

import { AuthContext } from "../contexts/AuthContext";
import { Router } from "react-router";

const Authentication = () => {
  const [name, setName] = useState();
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();

  const [formState, setFormState] = useState(0);
  const [error, setError] = useState();

  const [message, setMessage] = useState(0);
  const [open, setOpen] = useState(false);

  const { handleRegister, handleLogin } = useContext(AuthContext);

  const handleAuth = async (event) => {
    event.preventDefault();

    try {
      if (formState === 0) {
        let result = await handleLogin(username, password);
        Router("/home");
      }
      if (formState == 1) {
        let result = await handleRegister(name, username, password);

        setMessage(result);
        setOpen(true);
        setError("");
        setFormState(0);
        setPassword("");
        setUsername("");
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Authentication failed";
      setError(message);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Button
        variant={formState === 0 ? "contained" : ""}
        onClick={() => {
          setFormState(0);
        }}
      >
        {" "}
        Sign In
      </Button>
      <Button
        variant={formState === 1 ? "contained" : ""}
        onClick={() => {
          setFormState(1);
        }}
      >
        Sign Up
      </Button>
      <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleAuth}>
        {formState === 1 ? (
          <>
            <p>{name}</p>
            Full Name :
            <TextField
              margin="normal"
              required
              fullWidth
              id="fullname"
              name="fullname"
              autoFocus
              label="Full Name"
              onChange={(e) => {
                setName(e.target.value);
              }}
            ></TextField>
          </>
        ) : (
          <></>
        )}
        Username :{" "}
        <TextField
          margin="normal"
          required
          fullWidth
          id="username"
          name="username"
          autoFocus
          label="username"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        ></TextField>
        Password :{" "}
        <TextField
          margin="normal"
          required
          fullWidth
          id="password"
          name="password"
          autoFocus
          label="password"
          type="password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        ></TextField>
        <p style={{ color: "red" }}>{error}</p>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
          onClick={handleAuth}
        >
          {formState === 0 ? "Sign In" : "Sign Up"}
        </Button>
      </Box>
      <Snackbar open={open} autoHideDuration={4000} message={message} />
    </Box>
  );
};

export default Authentication;
