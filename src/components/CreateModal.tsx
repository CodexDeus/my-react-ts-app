import React, { useState } from "react";
import {
  Modal,
  Box,
  Button,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

const styles = {
  paper: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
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
};

interface CreateModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (email: string, password: string, confirmPassword: string) => void;
}

const CreateModal: React.FC<CreateModalProps> = ({ open, onClose }) => {
  // ✅ Local state for form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, confirmPassword });
    onClose(); // close modal after save
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Paper elevation={3} sx={styles.paper}>
        {/* Title */}
        <Box sx={styles.headingBox}>
          <Box sx={styles.divider} />
          <Typography variant="h4" align="center" sx={styles.title}>
            Create a new Student
          </Typography>
        </Box>

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit}>
          {/* Email */}
          <Typography
            variant="subtitle1"
            align="left"
            sx={{ ...styles.label, mt: 3, mb: -2 }}
          >
            Email
          </Typography>
          <TextField
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            margin="normal"
          />

          {/* Password */}
          <Typography
            variant="subtitle1"
            align="left"
            sx={{ ...styles.label, mt: 3, mb: -2 }}
          >
            Password
          </Typography>
          <TextField
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            margin="normal"
          />

          {/* Confirm Password */}
          <Typography
            variant="subtitle1"
            align="left"
            sx={{ ...styles.label, mt: 3, mb: -2 }}
          >
            Confirm Password
          </Typography>
          <TextField
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            fullWidth
            margin="normal"
          />

          {/* Submit */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={styles.button}
          >
            SAVE
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default CreateModal;
