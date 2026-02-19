import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography
} from "@mui/material";
import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [studentId, setStudentIdLocal] = useState("");
  const [password, setPassword] = useState("");
  const { setStudentId } = useContext(StudentContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!studentId || !password) {
      alert("Enter Student ID and Password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          studentId,
          password
        }
      );

      setStudentId(res.data.studentId);
      navigate("/home");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <Card sx={{ width: 350, margin: "100px auto" }}>
      <CardContent>
        <Typography variant="h6">Student Login</Typography>

        <TextField
          fullWidth
          label="Student ID"
          value={studentId}
          onChange={(e) => setStudentIdLocal(e.target.value)}
          sx={{ mt: 2 }}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mt: 2 }}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </CardContent>
    </Card>
  );
}
