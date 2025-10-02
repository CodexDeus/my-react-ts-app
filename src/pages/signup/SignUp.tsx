import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Card, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import { useAddUserMutation } from "../../features/users/usersApi";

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
    position: "relative",
    padding: 4,
    borderRadius: "20px",
    maxWidth: 400,
    width: "100%",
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

const SignUp: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [addUser, { isLoading, isSuccess, isError }] = useAddUserMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const user = {
        email,
        password,
        username: email.split("@")[0], // simple username
      };
      const response = await addUser(user).unwrap();

      alert(`${response.id} registered successfully!`);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      alert(error?.data?.message || "Signup failed");
    }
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
            Sign Up
          </Typography>
          <Typography variant="body1" align="center" gutterBottom sx={styles.description}>
            Enter your credentials to access your account
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            {/* Email */}
            <Typography variant="subtitle1" align="left" sx={{ ...styles.label, mt: 7, mb: -2 }}>
              Email
            </Typography>
            <TextField
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              margin="normal"
              sx={{ height: "44px" }}
            />

            {/* Password */}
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

            {/* Confirm Password */}
            <Typography variant="subtitle1" align="left" sx={{ ...styles.label, mt: 3, mb: -2 }}>
              Confirm Password
            </Typography>
            <TextField
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              fullWidth
              margin="normal"
              sx={{ height: "44px" }}
            />

            {/* Submit */}
            <Button type="submit" variant="contained" fullWidth sx={styles.button}>
              Sign Up
            </Button>

            {/* Loading Overlay */}
            {isLoading && (
              <Card
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  bgcolor: "rgba(255,255,255,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                  boxShadow: 0,
                }}
                elevation={0}
              >
                <CircularProgress color="primary" />
              </Card>
            )}

            {/* Status Messages */}
            {isSuccess && (
              <Typography align="center" color="success.main">
                Signup successful!
              </Typography>
            )}
            {isError && (
              <Typography align="center" color="error.main">
                Signup failed!
              </Typography>
            )}

            {/* Footer */}
            <Typography variant="body2" align="center" sx={styles.footerText}>
              Already have an account?{" "}
              <Link to="/signin" style={{ color: "#FEAF00" }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default SignUp;