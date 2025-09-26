import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, CardActions } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';

const NewsCard = ({ article }) => {
  const { title, description, url, urlToImage, publishedAt, source, author } = article;

  return (
    <Card className="news-card" elevation={3}>
      {urlToImage && (
        <CardMedia
          component="img"
          height="200"
          image={urlToImage}
          alt={title}
          className="news-image"
        />
      )}
      <CardContent>
        <Typography gutterBottom variant="h6" component="h2" className="news-title">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="news-description">
          {description}
        </Typography>
        
        <div className="news-meta">
          {author && (
            <div className="meta-item">
              <PersonIcon fontSize="small" />
              <Typography variant="caption" color="text.secondary">
                {author.length > 30 ? `${author.substring(0, 30)}...` : author}
              </Typography>
            </div>
          )}
          
          <div className="meta-item">
            <CalendarTodayIcon fontSize="small" />
            <Typography variant="caption" color="text.secondary">
              {new Date(publishedAt).toLocaleDateString()}
            </Typography>
          </div>
          
          {source?.name && (
            <div className="meta-item">
              <Typography variant="caption" color="text.secondary">
                {source.name}
              </Typography>
            </div>
          )}
        </div>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          color="primary"
          component="a"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<OpenInNewIcon />}
        >
          Read More
        </Button>
      </CardActions>
    </Card>
  );
};

export default NewsCard;
