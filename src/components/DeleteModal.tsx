import React from "react";
import { Modal, Box, Button, Typography, Paper } from "@mui/material";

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

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  studentName?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  open,
  onClose,
  onConfirm,
  studentName,
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Paper elevation={3} sx={styles.paper}>
        {/* Title */}
        <Box sx={styles.headingBox}>
          <Box sx={styles.divider} />
          <Typography variant="h4" align="center" sx={styles.title}>
            Confirm Delete
          </Typography>
        </Box>
        <Typography align="center" sx={{ mt: 2, mb: 3 }}>
          Are you sure you want to delete {studentName || "this student"}?
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={onConfirm}>
            Delete
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default DeleteModal;
