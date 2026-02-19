import React, { useEffect, useState, useContext } from "react";
import { Card, CardContent, Typography, Grid } from "@mui/material";
import { getRecommendation } from "../services/api";
import { StudentContext } from "../context/StudentContext";

export default function Dashboard() {
  const { studentId } = useContext(StudentContext);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendation = async () => {
      try {
        const res = await getRecommendation(studentId || "U55");
        console.log("Recommendation:", res.data);
        setRecommendation(res.data);
      } catch (err) {
        console.error("Failed to fetch recommendation", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendation();
  }, [studentId]);

  if (loading) return <Typography>Loading...</Typography>;
  if (!recommendation) return <Typography>No recommendation data</Typography>;

  const student = recommendation?.studentId || studentId || "Student";
  const currentLevel = recommendation?.current_level || "-";
  const totalScore = recommendation?.total_score || 0;
  const recommendedTopic = recommendation?.recommended_topic || "-";
  const difficultyAdjustment = recommendation?.difficulty_adjustment || "-";

  return (
    <Grid container spacing={3} style={{ padding: "2rem" }}>
      <Grid item xs={12}>
        <Typography variant="h4" gutterBottom>
          Welcome, {student}!
        </Typography>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Current Level</Typography>
            <Typography>{currentLevel}</Typography>
            <Typography variant="body2" color="textSecondary">
              Total score: {totalScore}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Recommended Topic</Typography>
            <Typography>{recommendedTopic}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Difficulty Adjustment</Typography>
            <Typography>{difficultyAdjustment}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
