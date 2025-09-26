import React, { useState, useEffect } from 'react';
import { Container, AppBar, Typography, Grid, CircularProgress, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import NewsCard from './components/NewsCard';
import axios from 'axios';
import './App.css';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [country, setCountry] = useState('us');
  const [category, setCategory] = useState('general');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/news?country=${country}&category=${category}`);
        setArticles(response.data.articles);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [country, category]);

  const countries = [
    { code: 'us', name: 'United States' },
    { code: 'gb', name: 'United Kingdom' },
    { code: 'ca', name: 'Canada' },
    { code: 'au', name: 'Australia' },
  ];

  const categories = [
    'business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'
  ];

  return (
    <div className="App">
      <AppBar position="static" className="app-bar">
        <Typography variant="h4" component="h1" className="title">
          News App
        </Typography>
        <div className="filters">
          <FormControl variant="outlined" className="filter">
            <InputLabel>Country</InputLabel>
            <Select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              label="Country"
            >
              {countries.map((c) => (
                <MenuItem key={c.code} value={c.code}>
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl variant="outlined" className="filter">
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              label="Category"
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </AppBar>

      <Container maxWidth="lg" className="container">
        {loading ? (
          <div className="loading">
            <CircularProgress />
            <Typography variant="h6" className="loading-text">Loading news...</Typography>
          </div>
        ) : (
          <Grid container spacing={3}>
            {articles.map((article, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <NewsCard article={article} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </div>
  );
}

export default App;
