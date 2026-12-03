import Task from "./models/Task.js";
import Employee from "./models/Employee.js";
import { deleteImage } from "./utils/cloud.js";

const inDays = (n) => {
  const d = new Date(Date.now() + n * 86400000);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

// Wipes both collections and puts the 3 sample people and 3 sample tasks back.
export async function seedSampleData() {
  // Remove the pictures from Cloudinary too, so nothing is left behind
  const [oldTasks, oldPeople] = await Promise.all([Task.find({}, "attachmentId"), Employee.find({}, "photoId")]);
  await Promise.all([...oldTasks.map((t) => deleteImage(t.attachmentId)), ...oldPeople.map((e) => deleteImage(e.photoId))]);
  await Promise.all([Task.deleteMany({}), Employee.deleteMany({})]);
  const [priya, arjun, sana] = await Employee.insertMany([
    { name: "Priya Raman", email: "priya@pulseworks.io", role: "Product Manager", department: "Operations", phone: "9840012345" },
    { name: "Arjun Mehta", email: "arjun@pulseworks.io", role: "Frontend Developer", department: "Engineering", phone: "9876543210" },
    { name: "Sana Iqbal", email: "sana@pulseworks.io", role: "UI Designer", department: "Design", phone: "" },
  ]);
  await Task.insertMany([
    { title: "Write the text for the home page", description: "Check the main heading and feature list with the design team.", assigneeId: priya.id, priority: "High", dueDate: inDays(2), status: "In progress" },
    { title: "Fix the login form messages", description: "Show a clear message when the email is empty or wrong.", assigneeId: arjun.id, priority: "Medium", dueDate: inDays(5), status: "Not started" },
    { title: "Share the brand colours", description: "Send the colour list and logo files to the team.", assigneeId: sana.id, priority: "Low", dueDate: inDays(-1), status: "Done" },
  ]);
}

export async function seedIfEmpty() {
  const [t, e] = await Promise.all([Task.countDocuments(), Employee.countDocuments()]);
  if (t === 0 && e === 0) { await seedSampleData(); console.log("Sample data added to the database."); }
}
