const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    enrollmentNumber: { type: String, required: true, trim: true },
    department: {
      type: String,
      required: true,
      enum: ['CSE', 'ECE', 'EEE', 'ME', 'CE', 'IT', 'Other'],
    },
    semester: { type: String, required: true, trim: true },
    academicYear: { type: String, required: true, trim: true },
    guideName: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    problemStatement: { type: String },
    objective: { type: String },
    components: { type: String },
    workingPrinciple: { type: String },
    applications: { type: String },
    futureScope: { type: String },
    technologies: [{ type: String }],
    images: [{ type: String }],
    circuitDiagram: { type: String },
    pdf: { type: String },
    ppt: { type: String },
    zip: { type: String },
    github: { type: String },
    video: { type: String },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    projectStatus: {
      type: String,
      enum: ['in-progress', 'completed'],
      default: 'in-progress',
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  },
  { timestamps: true }
);

projectSchema.pre(/^find/, function () {
  this.populate('category', 'name');
});

module.exports = mongoose.model('Project', projectSchema);
