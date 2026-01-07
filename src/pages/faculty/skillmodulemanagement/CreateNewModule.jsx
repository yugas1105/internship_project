import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  Paper,
  MenuItem,
  Switch,
  FormControlLabel,
} from "@mui/material";
import * as XLSX from "xlsx";
import { useMutation } from "@tanstack/react-query";
import { createSkillModule } from "../../../apiCalls/StudentModuleApi.jsx";
import { useSelector } from "react-redux";
import { useAlert } from "../../../components/CustomAlert.jsx";

const CreateNewModule = () => {
  const { userData } = useSelector((state) => state.user);
  const { showAlert } = useAlert();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // ✅ NEW DYNAMIC FIELDS
  const [tags, setTags] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState("");
  const [level, setLevel] = useState("intro");
  const [published, setPublished] = useState(false);

  const [content, setContent] = useState([]);
  const [assessments, setAssessments] = useState([]);

  // Read Excel
  const readExcel = (file, setter) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);
      setter(data);
    };
    reader.readAsBinaryString(file);
  };

  const { mutate, isLoading } = useMutation({
    mutationFn: createSkillModule,
    onSuccess: () => {
      showAlert("Skill Module Created Successfully", "success");
      setTitle("");
      setDescription("");
      setTags("");
      setEstimatedMinutes("");
      setLevel("intro");
      setPublished(false);
      setContent([]);
      setAssessments([]);
    },
    onError: () => {
      showAlert("Failed to create Skill Module", "error");
    },
  });

  // FINAL SUBMIT
  const handleSubmit = () => {
    if (!title || !content.length || !assessments.length) {
      showAlert("Please fill all required fields", "warning");
      return;
    }

    mutate({
      title,
      description,
      tags: tags.split(",").map((t) => t.trim()),
      estimatedMinutes: Number(estimatedMinutes),
      level,
      author: userData?._id,
      content,
      assessments,
      published,
    });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" mb={2}>
        Create Skill Module
      </Typography>

      {/* TITLE */}
      <TextField
        label="Module Title"
        fullWidth
        sx={{ mb: 2 }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DESCRIPTION */}
      <TextField
        label="Description"
        fullWidth
        multiline
        rows={3}
        sx={{ mb: 2 }}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* TAGS */}
      <TextField
        label="Tags (comma separated)"
        fullWidth
        sx={{ mb: 2 }}
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="react, javascript, frontend"
      />

      {/* ESTIMATED MINUTES */}
      <TextField
        label="Estimated Minutes"
        type="number"
        fullWidth
        sx={{ mb: 2 }}
        value={estimatedMinutes}
        onChange={(e) => setEstimatedMinutes(e.target.value)}
      />

      {/* LEVEL */}
      <TextField
        select
        label="Level"
        fullWidth
        sx={{ mb: 2 }}
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <MenuItem value="intro">Intro</MenuItem>
        <MenuItem value="intermediate">Intermediate</MenuItem>
        <MenuItem value="advanced">Advanced</MenuItem>
      </TextField>

      {/* PUBLISHED */}
      <FormControlLabel
        control={
          <Switch
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
        }
        label={published ? "Published" : "Draft"}
        sx={{ mb: 2 }}
      />

      {/* UPLOAD CONTENT */}
      <Button variant="contained" component="label" sx={{ mr: 2 }}>
        Upload Content Excel
        <input
          type="file"
          hidden
          accept=".xlsx, .xls"
          onChange={(e) => readExcel(e.target.files[0], setContent)}
        />
      </Button>

      {/* UPLOAD ASSESSMENTS */}
      <Button variant="contained" component="label">
        Upload Assessments Excel
        <input
          type="file"
          hidden
          accept=".xlsx, .xls"
          onChange={(e) => readExcel(e.target.files[0], setAssessments)}
        />
      </Button>

      {/* CONTENT PREVIEW */}
      <Paper sx={{ mt: 4, p: 2 }}>
        <Typography variant="h6">Content Preview</Typography>
        <List>
          {content.map((item, i) => (
            <ListItem key={i}>
              <strong>{item.title}</strong> — {item.body}
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* ASSESSMENTS PREVIEW */}
      <Paper sx={{ mt: 3, p: 2 }}>
        <Typography variant="h6">Assessments Preview</Typography>
        <List>
          {assessments.map((q, i) => (
            <ListItem key={i}>
              {q.questionDescription} (Marks: {q.maxMarks})
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* SUBMIT */}
      <Button
        sx={{ mt: 3 }}
        variant="contained"
        color="success"
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? "Creating..." : "Submit Skill Module"}
      </Button>
    </Box>
  );
};

export default CreateNewModule;
