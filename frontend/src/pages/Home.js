import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid, Card, CardContent, Typography, Button, CardActions } from "@mui/material";
import { API } from "../services/api"; 

export default function Home() {
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await API.get("/api/topics"); // <-- fetch topics via API service
        console.log("Fetched topics:", res.data);
        setTopics(res.data);
      } catch (err) {
        console.error("Failed to fetch topics", err);
        // Temporary fallback to show cards even if API fails
        setTopics([
          { id: 1, name: "Basics of Programming" },
          { id: 2, name: "Machine Learning Basics" },
          { id: 3, name: "Neural Networks Basics" }
        ]);
      }
    };

    fetchTopics();
  }, []);

  const handleAttemptQuiz = (topicName) => {
    // Navigate to Quiz page and pass topic as state
    navigate("/quiz", { state: { topic: topicName } });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4" gutterBottom>
        Your Courses
      </Typography>

      <Grid container spacing={4}>
        {topics.slice(0,3).map((topic) => (
          <Grid item xs={12} sm={6} md={4} key={topic.id}>
            <Card
              elevation={6}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "180px",
                backgroundColor: "#f5f5f5",
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {topic.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Start your quiz and track your progress.
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() => handleAttemptQuiz(topic.name)}
                >
                  Attempt Quiz
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
