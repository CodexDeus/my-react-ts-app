import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useSignInMutation } from "../../features/users/usersApi";

const styles = {
  gradientBg: {
    minHeight: "100vh",
    width: "100vw",
    position: "fixed",
    top: 0,
    left: 0,
    background: "linear-gradient(to right, #FEAF00, #F8D442)",
    zIndex: -1,
  },
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 1,
  },
  paper: {
    padding: 4,
    borderRadius: "20px",
  },
  headingBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 2,
    mt: 4,
  },
  divider: {
    width: "0px",
    height: "32px",
    mr: 2,
    border: "3px solid #F8D442",
  },
  title: {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: "bold",
  },
  subtitle: {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: "SemiBold",
    mt: 5,
  },
  description: {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: "SemiBold",
    color: "#6C6C6C",
  },
  label: {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: "SemiBold",
    color: "#6C6C6C",
  },
  button: {
    mt: 3.5,
    height: "44px",
    borderRadius: "4px",
    bgcolor: "#FEAF00FF",
    fontFamily: "Montserrat, sans-serif",
    fontWeight: 500,
    fontSize: "14px",
    color: "#FFFFFF",
  },
  footerText: {
    mt: 4,
    fontFamily: "Montserrat, sans-serif",
    fontWeight: 400,
    color: "#6C6C6C",
    fontSize: "14px",
  },
};

const SignIn: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [signIn] = useSignInMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn({ username, password });
  };

  return (
    <>
      <Box sx={styles.gradientBg} />

      <Box sx={styles.container}>
        <Paper elevation={3} sx={styles.paper}>
          {/* Title */}
          <Box sx={styles.headingBox}>
            <Box sx={styles.divider} />
            <Typography variant="h4" align="center" sx={styles.title}>
              CRUD OPERATIONS
            </Typography>
          </Box>

          {/* Subheading */}
          <Typography variant="h5" align="center" gutterBottom sx={styles.subtitle}>
            Sign In
          </Typography>
          <Typography variant="body1" align="center" gutterBottom sx={styles.description}>
            Enter your credentials to access your account
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="subtitle1" align="left" sx={{ ...styles.label, mt: 7, mb: -2 }}>
              Email
            </Typography>
            <TextField
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              fullWidth
              margin="normal"
              sx={{ height: "44px" }}
            />

            <Typography variant="subtitle1" align="left" sx={{ ...styles.label, mt: 3, mb: -2 }}>
              Password
            </Typography>
            <TextField
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              margin="normal"
              sx={{ height: "44px" }}
            />

            <Button type="submit" variant="contained" fullWidth sx={styles.button}>
              Sign In
            </Button>

            <Typography variant="body2" align="center" sx={styles.footerText}>
              Don't have an account?{" "}
              <Link to="/signup" style={{ color: "#FEAF00" }}>
                Register
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default SignIn;
