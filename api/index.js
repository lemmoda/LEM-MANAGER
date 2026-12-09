require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const { readSheet } = require("../server/services/sheetsService");

const app = express();
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || true }));
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "LEM MODA POS", mode: process.env.NODE_ENV || "development" });
});

app.post("/api/auth/login", async (req, res) => {
  // Demo login intentionally disabled: connect a real users sheet and password hashes before production.
  return res.status(501).json({
    error: "Autenticación pendiente de configurar",
    detail: "Crea la hoja USUARIOS y define contraseñas con hash antes de habilitar el acceso."
  });
});

app.get("/api/sheets/:kind", async (req, res) => {
  const map = {
    caja: process.env.SHEET_CAJA_ID,
    inventario: process.env.SHEET_INVENTARIO_ID,
    gastos: process.env.SHEET_GASTOS_ID,
    check: process.env.SHEET_CHECK_ID,
    matriz: process.env.SHEET_MATRIZ_ID
  };
  const spreadsheetId = map[req.params.kind];
  if (!spreadsheetId) return res.status(404).json({ error: "Fuente no configurada" });
  try {
    const rows = await readSheet(spreadsheetId, req.query.range || "A:Z");
    res.json({ ok: true, rows });
  } catch (err) {
    res.status(500).json({ error: "No se pudo leer Google Sheets", detail: err.message });
  }
});

module.exports = app;
