import React, { useState, useMemo } from "react";
import {
  Box,
  Button,
  List,
  ListItem,
  Avatar,
  Typography,
  IconButton,
  Paper,
  TextField,
  InputAdornment,
  Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import CreateModal from "../../components/CreateModal";
import DeleteModal from "../../components/DeleteModal";

import "../../assets/css/dashboard.css";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  enrollNumber: string;
  admissionDate: string;
  avatar: string;
}

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Karthi",
    email: "karthi@gmmail.com",
    phone: "7305477760",
    enrollNumber: "1234567305477760",
    admissionDate: "08-Dec, 2021",
    avatar: "https://via.placeholder.com/40",
  },
  {
    id: 2,
    name: "James",
    email: "james@gmmail.com",
    phone: "83254651328",
    enrollNumber: "1234567305477760",
    admissionDate: "08-Dec, 2021",
    avatar: "https://via.placeholder.com/40",
  },
  {
    id: 3,
    name: "Andrew",
    email: "Andrew@gmmail.com",
    phone: "2703064686",
    enrollNumber: "1234567305477760",
    admissionDate: "08-Dec, 2021",
    avatar: "https://via.placeholder.com/40",
  },
];

const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<Student[]>(initialStudents);

  // modal state: "create" | "delete" | null
  const [openModal, setOpenModal] = useState<null | "create" | "delete">(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  // Debounced search filter
  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return students;
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.phone.toLowerCase().includes(searchTerm)
    );
  }, [searchTerm, students]);

  // Debounce handler
  let debounceTimer: ReturnType<typeof setTimeout>;
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      setSearchTerm(value);
    }, 500);
  };

  // modal handlers
  const handleOpenCreate = () => setOpenModal("create");
  const handleOpenDelete = (student: Student) => {
    setStudentToDelete(student);
    setOpenModal("delete");
  };
  const handleCloseModal = () => {
    setOpenModal(null);
    setStudentToDelete(null);
  };

  // add student
  const handleAddStudent = (email: string) => {
    const newStudent: Student = {
      id: students.length + 1,
      name: email.split("@")[0], // quick demo: derive name from email
      email,
      phone: "0000000000",
      enrollNumber: Math.floor(Math.random() * 1000000).toString(),
      admissionDate: new Date().toLocaleDateString(),
      avatar: "https://via.placeholder.com/40",
    };
    setStudents((prev) => [...prev, newStudent]);
    handleCloseModal();
  };

  // confirm delete
  const handleConfirmDelete = () => {
    if (studentToDelete) {
      setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
    }
    handleCloseModal();
  };

  return (
    <Box className="dashboard-container">
      {/* Sidebar */}
      <Box component="aside" className="sidebar">
        <Avatar src="/avatar.jpg" className="sidebar-avatar" />
        <Typography variant="h6" className="sidebar-name">
          Karthi Madesh
        </Typography>
        <Typography variant="h6" className="sidebar-role">
          Admin
        </Typography>
        <Box className="role-box">
          <Box component="img" src="/School.png" alt="School" className="icon" />
          <Typography variant="subtitle1" className="role-text">
            Students
          </Typography>
        </Box>
        <List className="logout-list">
          <ListItem className="logout-item">
            <Typography variant="body1" className="logout-text">
              Logout
            </Typography>
            <Box component="img" src="/logout.png" alt="logout" className="icon" />
          </ListItem>
        </List>
      </Box>

      {/* Main */}
      <Box component="main" className="main-content">
        {/* Search */}
        <Box className="search-bar">
          <TextField
            type="search"
            size="small"
            placeholder="Search..."
            variant="outlined"
            onChange={handleSearchChange}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon />
                  </InputAdornment>
                ),
              },
            }}
            className="search-input"
          />
        </Box>

        {/* Header */}
        <Box className="header">
          <Typography variant="h5" className="header-title">
            Students List
          </Typography>
          <Button className="add-button" onClick={handleOpenCreate}>
            Add New Student
          </Button>
        </Box>

        <Divider />

        {/* Student List */}
        <Box className="student-list">
          <Box className="student-list-header">
            <Box className="field email">Email</Box>
            <Box className="field name">Name</Box>
            <Box className="field phone">Phone</Box>
            <Box className="field enroll">Enroll Number</Box>
            <Box className="field date">Admission Date</Box>
          </Box>

          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <Paper key={student.id} className="student-card">
                <Box className="student-avatar">
                  <Avatar src={student.avatar} />
                </Box>
                <Box className="student-details">
                  <Box className="field-email">{student.email}</Box>
                  <Box className="field-name">{student.name}</Box>
                  <Box className="field-phone">{student.phone}</Box>
                  <Box className="field-enroll">{student.enrollNumber}</Box>
                  <Box className="field-date">{student.admissionDate}</Box>
                </Box>
                <Box className="actions">
                  <IconButton color="warning">
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleOpenDelete(student)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Paper>
            ))
          ) : (
            <Typography align="center" sx={{ mt: 4, color: "gray" }}>
              No students found
            </Typography>
          )}
        </Box>

        {/* Modals */}
        <CreateModal
          open={openModal === "create"}
          onClose={handleCloseModal}
          // 👇 pass handler down
          onSave={handleAddStudent}
        />
        <DeleteModal
          open={openModal === "delete"}
          onClose={handleCloseModal}
          onConfirm={handleConfirmDelete}
          studentName={studentToDelete?.name}
        />
      </Box>
    </Box>
  );
};

export default Dashboard;
