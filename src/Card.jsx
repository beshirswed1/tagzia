    // NutCard.jsx
    import * as React from "react";
    import Card from "@mui/material/Card";
    import CardContent from "@mui/material/CardContent";
    import CardMedia from "@mui/material/CardMedia";
    import Typography from "@mui/material/Typography";
    import CardActionArea from "@mui/material/CardActionArea";

    export default function NutCard({ name, image, desc, color = "#4CAF50" }) {
    return (
        <Card
        sx={{
            width: 300, // عرض ثابت للكارت
            minHeight: 400, // طول موحد
            margin: "0 auto",
            borderRadius: "16px",
            justifyContent:"center",
            alignItems:"center",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transition: "all 0.3s ease",
            boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
            "&:hover": {
            transform: "translateY(-6px) scale(1.02)",
            boxShadow: `0 10px 20px ${color}44`,
            },
        }}
        >
        <CardActionArea>
            <CardMedia
            component="img"
            height="170"
            image={image}
            alt={name}
            sx={{ objectFit: "cover" }}
            />
            <CardContent
            sx={{
                backgroundColor: "#fff",
                textAlign: "center",
                borderTop: `3.9px solid ${color}`,
                padding: "12px",
            }}
            >
            <Typography
                gutterBottom
                variant="subtitle1"
                sx={{
                fontWeight: "bold",
                fontFamily: "'Cairo', sans-serif",
                color,
                fontSize: "1.5rem",
                }}
            >
                {name}
            </Typography>
            <Typography
                variant="body2"
                sx={{
                color: "text.secondary",
                fontFamily: "'Cairo', sans-serif",
                lineHeight: 1.5,
                fontSize: "0.85rem",
                }}
            >
                {desc}
            </Typography>
            </CardContent>
        </CardActionArea>
        </Card>
    );
    }
