import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());


app.get("/posts", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM posts ORDER BY id DESC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).send("Error al obtener");
    }
});


app.post("/posts", async (req, res) => {
    try {
        const { titulo, img, descripcion } = req.body;
        const result = await pool.query(
            "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1,$2,$3,0) RETURNING *",
            [titulo, img, descripcion]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).send("Error al crear");
    }
});


app.put("/posts/like/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *",
            [id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).send("Error al dar like");
    }
});


app.delete("/posts/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM posts WHERE id = $1", [id]);
        res.json({ message: "Post eliminado" });
    } catch (error) {
        res.status(500).send("Error al eliminar");
    }
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
