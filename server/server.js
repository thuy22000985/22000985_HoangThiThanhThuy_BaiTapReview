import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());


await mongoose.connect("mongodb://127.0.0.1:27017/medicine_db");


const MedicineSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    image: String,
    star: Number,
    description: String,
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Medicine = mongoose.model("Medicine", MedicineSchema);


app.get("/medicines", async (req, res) => {
  const list = await Medicine.find();
  res.json(list);
});


app.post("/medicines", async (req, res) => {
  try {
    const medicine = new Medicine(req.body);
    await medicine.save();
    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/medicines/:id", async (req, res) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/medicines/:id", async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server chạy port 4000
app.listen(4000, () => console.log("API running at http://localhost:4000"));
