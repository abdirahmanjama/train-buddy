import { app } from "./app.ts";

const port = Number(process.env.PORT ?? 8000);

app.listen(port, () => {
  console.log(`Train Buddy API running at http://localhost:${port}`);
});
