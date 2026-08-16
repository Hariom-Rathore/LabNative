import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiSave, FiEdit3, FiDownload, FiX, FiFile, FiImage } from 'react-icons/fi';
import { projectsAPI, categoriesAPI, handleApiError } from '../services/api';
import { toast } from 'react-hot-toast';

const techOptions = [
  'Arduino', 'ESP32', 'IoT', 'Embedded Systems', 'Robotics', 'Machine Learning',
  'Artificial Intelligence', 'Python', 'Java', 'C++', 'Electronics', 'Automation',
  'Cyber Security', 'Cloud Computing', 'Data Science', 'React', 'Node.js', 'MongoDB',
  'Flutter', 'Kotlin', 'Swift', 'Rust', 'Go', 'Docker', 'Kubernetes',
];

const departmentOptions = [
  { value: 'CSE', label: 'Computer Science & Engineering' },
  { value: 'ECE', label: 'Electronics & Communication Engineering' },
  { value: 'EEE', label: 'Electrical & Electronics Engineering' },
  { value: 'ME', label: 'Mechanical Engineering' },
  { value: 'CE', label: 'Civil Engineering' },
  { value: 'IT', label: 'Information Technology' },
  { value: 'Other', label: 'Other' },
];

const SubmitProjectPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    studentName: '',
    enrollmentNumber: '',
    department: '',
    semester: '',
    academicYear: '',
    guideName: '',
    description: '',
    problemStatement: '',
    objective: '',
    components: '',
    workingPrinciple: '',
    applications: '',
    futureScope: '',
    technologies: [],
    github: '',
    video: '',
    categoryId: '',
    projectStatus: 'in-progress',
    images: [],
    circuitDiagram: null,
    pdf: null,
    ppt: null,
    zip: null,
  });

  const totalSteps = 4;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await categoriesAPI.getAll();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTechToggle = (tech) => {
    setFormData((prev) => {
      const newTech = prev.technologies.includes(tech)
        ? prev.technologies.filter((t) => t !== tech)
        : [...prev.technologies, tech];
      return { ...prev, technologies: newTech };
    });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files.length > 0) {
      if (name === 'images') {
        const newFiles = Array.from(files);
        setFormData((prev) => ({ ...prev, images: [...prev.images, ...newFiles] }));
        setPreviewImages((prev) =>
          [...prev, ...newFiles.map((f) => URL.createObjectURL(f))]
        );
      } else {
        setFormData((prev) => ({ ...prev, [name]: files[0] }));
      }
    }
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
    setPreviewImages((prev) => {
      const newPreviews = [...prev];
      URL.revokeObjectURL(newPreviews[index]);
      return newPreviews.filter((_, i) => i !== index);
    });
  };

  const removeFile = (fieldName) => {
    setFormData((prev) => ({ ...prev, [fieldName]: null }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataObj = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'technologies') {
          value.forEach((tech) => formDataObj.append('technologies', tech));
        } else if (key === 'images') {
          value.forEach((img) => formDataObj.append('images', img));
        } else if (value instanceof File) {
          formDataObj.append(key, value);
        } else if (value !== null && value !== '') {
          formDataObj.append(key, value);
        }
      });

      const { data } = await projectsAPI.create(formDataObj);
      toast.success(data.message || 'Project submitted successfully!');
      setFormData({
        title: '',
        studentName: '',
        enrollmentNumber: '',
        department: '',
        semester: '',
        academicYear: '',
        guideName: '',
        description: '',
        problemStatement: '',
        objective: '',
        components: '',
        workingPrinciple: '',
        applications: '',
        futureScope: '',
        technologies: [],
        github: '',
        video: '',
        categoryId: '',
        projectStatus: 'in-progress',
        images: [],
        circuitDiagram: null,
        pdf: null,
        ppt: null,
        zip: null,
      });
      setCurrentStep(1);
    } catch (err) {
      console.error('Error submitting project:', err);
      toast.error(handleApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => {
    return (
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3, 4].map((step) => (
          <React.Fragment key={step}>
            <motion.div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                currentStep >= step
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-dark-700 text-gray-500'
              }`}
              initial={{ scale: 0.8 }}
              animate={{ scale: currentStep === step ? 1.1 : 1 }}
            >
              {step}
            </motion.div>
            {step < 4 && (
              <div
                className={`w-16 h-1 transition-all ${
                  currentStep > step
                    ? 'bg-primary-600'
                    : 'bg-gray-200 dark:bg-dark-700'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  };

  const steps = [
    { number: 1, label: 'Basic Information' },
    { number: 2, label: 'Project Details' },
    { number: 3, label: 'Technologies & Links' },
    { number: 4, label: 'Upload Files' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Submit Your Project
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Share your laboratory project with the community. No login required!
        </p>
      </motion.div>

      <div className="card p-8">
        {renderStepIndicator()}

        <div className="mb-6">
          <h2 className="font-display text-xl font-semibold text-center text-gray-700 dark:text-gray-200">
            Step {currentStep} of {totalSteps}: {steps.find(s => s.number === currentStep)?.label}
          </h2>
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Project Status
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, projectStatus: 'in-progress' })
                        }
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl text-center transition-all border-2 ${
                          formData.projectStatus === 'in-progress'
                            ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-500'
                            : 'bg-gray-100 dark:bg-dark-800 border-transparent hover:border-gray-300'
                        }`}
                      >
                        <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                          In Progress
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Kaam chal raha hai
                        </div>
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, projectStatus: 'completed' })
                        }
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl text-center transition-all border-2 ${
                          formData.projectStatus === 'completed'
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                            : 'bg-gray-100 dark:bg-dark-800 border-transparent hover:border-gray-300'
                        }`}
                      >
                        <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                          Completed
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Poora ho gaya
                        </div>
                      </motion.button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter project title"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Enrollment Number *
                      </label>
                      <input
                        type="text"
                        name="enrollmentNumber"
                        value={formData.enrollmentNumber}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Enter enrollment number"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Department *
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select Department</option>
                        {departmentOptions.map((dept) => (
                          <option key={dept.value} value={dept.value}>
                            {dept.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Semester *
                      </label>
                      <input
                        type="text"
                        name="semester"
                        value={formData.semester}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., 6th Semester"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Academic Year *
                      </label>
                      <input
                        type="text"
                        name="academicYear"
                        value={formData.academicYear}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., 2023-24"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Guide Name *
                    </label>
                    <input
                      type="text"
                      name="guideName"
                      value={formData.guideName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter guide/professor name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Project Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="Describe your project in detail..."
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Problem Statement
                    </label>
                    <textarea
                      name="problemStatement"
                      value={formData.problemStatement}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="What problem does your project solve?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Objective
                    </label>
                    <textarea
                      name="objective"
                      value={formData.objective}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="What is the main goal of your project?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Components Used
                    </label>
                    <textarea
                      name="components"
                      value={formData.components}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="List the hardware components used..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Working Principle
                    </label>
                    <textarea
                      name="workingPrinciple"
                      value={formData.workingPrinciple}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="Explain how your project works..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Applications
                      </label>
                      <textarea
                        name="applications"
                        value={formData.applications}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Where can this project be used?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Future Scope
                      </label>
                      <textarea
                        name="futureScope"
                        value={formData.futureScope}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="What improvements can be made?"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Category
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      <motion.button
                        type="button"
                        onClick={() => setFormData({ ...formData, categoryId: '' })}
                        className={`p-3 rounded-xl text-center transition-all ${
                          !formData.categoryId
                            ? 'bg-primary-100 dark:bg-dark-700 text-primary-700 dark:text-white ring-2 ring-primary-500'
                            : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                        }`}
                      >
                        None
                      </motion.button>
                      {categories.map((cat) => (
                        <motion.button
                          key={cat._id}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, categoryId: cat._id })
                          }
                          className={`p-3 rounded-xl text-center transition-all ${
                            formData.categoryId === cat._id
                              ? 'bg-primary-100 dark:bg-dark-700 text-primary-700 dark:text-white ring-2 ring-primary-500'
                              : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                          }`}
                        >
                          {cat.name}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Technologies Used
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {techOptions.map((tech) => (
                        <motion.button
                          key={tech}
                          type="button"
                          onClick={() => handleTechToggle(tech)}
                          className={`p-3 rounded-xl text-center text-sm transition-all ${
                            formData.technologies.includes(tech)
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                          }`}
                        >
                          {tech}
                        </motion.button>
                      ))}
                    </div>

                    {formData.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {formData.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary-100 dark:bg-dark-700 text-primary-700 dark:text-white text-sm"
                          >
                            {tech}
                            <button
                              type="button"
                              onClick={() => handleTechToggle(tech)}
                              className="ml-2 hover:text-primary-600"
                            >
                              <FiX className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        GitHub Link
                      </label>
                      <input
                        type="url"
                        name="github"
                        value={formData.github}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="https://github.com/username/repo"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Video Demo Link
                      </label>
                      <input
                        type="url"
                        name="video"
                        value={formData.video}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="https://youtube.com/watch?v=..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Project Images
                    </label>
                    <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500 transition-all">
                      <input
                        type="file"
                        name="images"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                        id="images-upload"
                      />
                      <label htmlFor="images-upload" className="cursor-pointer">
                        <FiImage className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Click to upload images
                        </span>
                      </label>
                    </div>

                    {previewImages.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {previewImages.map((preview, index) => (
                          <div key={index} className="relative">
                            <img
                              src={preview}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-24 object-cover rounded-xl"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                            >
                              <FiX className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Circuit Diagram
                      </label>
                      <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl p-6 text-center">
                        <input
                          type="file"
                          name="circuitDiagram"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                          id="circuit-upload"
                        />
                        <label htmlFor="circuit-upload" className="cursor-pointer">
                          <FiFile className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Upload Circuit Diagram
                          </span>
                        </label>
                        {formData.circuitDiagram && (
                          <div className="mt-3 flex items-center justify-between p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                            <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {formData.circuitDiagram.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile('circuitDiagram')}
                              className="text-red-500"
                            >
                              <FiX />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        PDF Report
                      </label>
                      <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl p-6 text-center">
                        <input
                          type="file"
                          name="pdf"
                          accept=".pdf"
                          onChange={handleFileChange}
                          className="hidden"
                          id="pdf-upload"
                        />
                        <label htmlFor="pdf-upload" className="cursor-pointer">
                          <FiFile className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Upload PDF Report
                          </span>
                        </label>
                        {formData.pdf && (
                          <div className="mt-3 flex items-center justify-between p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                            <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {formData.pdf.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile('pdf')}
                              className="text-red-500"
                            >
                              <FiX />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Presentation (PPT/PPTX)
                      </label>
                      <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl p-6 text-center">
                        <input
                          type="file"
                          name="ppt"
                          accept=".ppt,.pptx"
                          onChange={handleFileChange}
                          className="hidden"
                          id="ppt-upload"
                        />
                        <label htmlFor="ppt-upload" className="cursor-pointer">
                          <FiFile className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Upload PPT
                          </span>
                        </label>
                        {formData.ppt && (
                          <div className="mt-3 flex items-center justify-between p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                            <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {formData.ppt.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile('ppt')}
                              className="text-red-500"
                            >
                              <FiX />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Source Code (ZIP)
                      </label>
                      <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl p-6 text-center">
                        <input
                          type="file"
                          name="zip"
                          accept=".zip"
                          onChange={handleFileChange}
                          className="hidden"
                          id="zip-upload"
                        />
                        <label htmlFor="zip-upload" className="cursor-pointer">
                          <FiFile className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Upload ZIP file
                          </span>
                        </label>
                        {formData.zip && (
                          <div className="mt-3 flex items-center justify-between p-2 bg-gray-50 dark:bg-dark-800 rounded-lg">
                            <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {formData.zip.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile('zip')}
                              className="text-red-500"
                            >
                              <FiX />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between pt-6 border-t border-gray-200 dark:border-dark-700">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                currentStep === 1
                  ? 'bg-gray-200 dark:bg-dark-700 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              Previous
            </button>

            {currentStep === totalSteps ? (
              <motion.button
                type="submit"
                disabled={isSubmitting || !formData.title || !formData.studentName || !formData.department || !formData.guideName || !formData.academicYear || !formData.enrollmentNumber || !formData.semester}
                whileHover={!isSubmitting ? { scale: 1.03 } : {}}
                className={`px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 flex items-center gap-2 ${
                  isSubmitting || !formData.title || !formData.studentName || !formData.department || !formData.guideName || !formData.academicYear || !formData.enrollmentNumber || !formData.semester
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <FiSave className="w-5 h-5" />
                    Submit Project
                  </>
                )}
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={nextStep}
                whileHover={{ scale: 1.03 }}
                className="px-8 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Next Step
              </motion.button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitProjectPage;
