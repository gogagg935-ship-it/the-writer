
    result.parts = result.parts.slice(0, 60).filter(p =>
      Array.isArray(p) && p.length >= 7 &&
      p.slice(0, 6).every(v => Number.isFinite(Number(v))) &&
      /^#[0-9a-f]{6}$/i.test(String(p[6]))
    );
    result.count = Math.max(1, Math.min(15, Number(result.count) || 1));
    result.spread = Math.max(2, Math.min(30, Number(result.spread) || 8));
    return res.json({ result });
  } catch (error) {
    console.error("Wish API error:", error);
    return res.status(500).json({ error: "Ошибка сервера при обработке желания." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => {
  console.log(`The Writer is running on http://localhost:${port}`);
});
