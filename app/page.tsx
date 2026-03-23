"use client";

import { useState, ChangeEvent, FormEvent } from 'react';

// Types for form data and errors
interface FormData {
  // Step 1
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  // Step 2
  companyName: string;
  companySize: string;
  industry: string;
  website: string;
  // Step 3
  problemStatement: string;
  currentSolution: string;
  interestedFeatures: string[];
  timeline: string;
  // Step 4
  demoDate: string;
  demoTime: string;
  timeZone: string;
  additionalParticipants: string;
}

interface FormErrors {
  [key: string]: string | undefined;
  fullName?: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  companyName?: string;
  companySize?: string;
  industry?: string;
  website?: string;
  problemStatement?: string;
  currentSolution?: string;
  interestedFeatures?: string;
  timeline?: string;
  demoDate?: string;
  demoTime?: string;
  timeZone?: string;
  additionalParticipants?: string;
}

// Step indicators at the top of the form 
// This is a simple step indicator that shows the current step and the total steps
const StepIndicator = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${i < currentStep ? 'bg-blue-600 border-blue-600 text-white' :
              i === currentStep ? 'border-blue-600 text-blue-600' : 'border-gray-300 text-gray-300'
              }`}>
              {i + 1}
            </div>
            {i < totalSteps - 1 && (
              <div className={`w-full h-1 mx-2 ${i < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`} style={{ width: '100px' }}></div>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-2 text-sm">
        <div className="text-blue-600 font-medium">Basic Info</div>
        <div className={currentStep >= 1 ? "text-blue-600 font-medium" : "text-gray-400"}>Company</div>
        <div className={currentStep >= 2 ? "text-blue-600 font-medium" : "text-gray-400"}>Requirements</div>
        <div className={currentStep >= 3 ? "text-blue-600 font-medium" : "text-gray-400"}>Schedule</div>
        <div className={currentStep >= 4 ? "text-blue-600 font-medium" : "text-gray-400"}>Confirmation</div>
      </div>
    </div>
  );
};

// Form step 1: Personal information
const Step1 = ({ formData, setFormData, errors }: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
      <p className="text-gray-600">Let&apos;s start with some basic details about you.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
        <input
          type="text"
          value={formData.fullName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, fullName: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="John Doe"
        />
        {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address*</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="john.doe@example.com"
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title*</label>
        <input
          type="text"
          value={formData.jobTitle}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, jobTitle: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="Product Manager"
        />
        {errors.jobTitle && <p className="mt-1 text-sm text-red-600">{errors.jobTitle}</p>}
      </div>
    </div>
  );
};

// Form step 2: Company information
const Step2 = ({ formData, setFormData, errors }: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Company Information</h2>
      <p className="text-gray-600">Tell us about your organization.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name*</label>
        <input
          type="text"
          value={formData.companyName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, companyName: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="Acme Inc."
        />
        {errors.companyName && <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Company Size*</label>
        <select
          value={formData.companySize}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, companySize: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select company size</option>
          <option value="1-10">1-10 employees</option>
          <option value="11-50">11-50 employees</option>
          <option value="51-200">51-200 employees</option>
          <option value="201-500">201-500 employees</option>
          <option value="501-1000">501-1000 employees</option>
          <option value="1000+">1000+ employees</option>
        </select>
        {errors.companySize && <p className="mt-1 text-sm text-red-600">{errors.companySize}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Industry*</label>
        <select
          value={formData.industry}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, industry: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select industry</option>
          <option value="technology">Technology</option>
          <option value="finance">Finance</option>
          <option value="healthcare">Healthcare</option>
          <option value="education">Education</option>
          <option value="retail">Retail</option>
          <option value="manufacturing">Manufacturing</option>
          <option value="other">Other</option>
        </select>
        {errors.industry && <p className="mt-1 text-sm text-red-600">{errors.industry}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
        <input
          type="url"
          value={formData.website}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, website: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          placeholder="https://www.example.com"
        />
      </div>
    </div>
  );
};

// Form step 3: Project requirements
const Step3 = ({ formData, setFormData, errors }: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Project Requirements</h2>
      <p className="text-gray-600">Help us understand your needs and challenges.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">What problem are you trying to solve?*</label>
        <textarea
          value={formData.problemStatement}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, problemStatement: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          rows={3}
          placeholder="Describe the challenge your team is facing..."
        ></textarea>
        {errors.problemStatement && <p className="mt-1 text-sm text-red-600">{errors.problemStatement}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Current solution (if any)</label>
        <textarea
          value={formData.currentSolution}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, currentSolution: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          rows={2}
          placeholder="What tools or processes are you currently using?"
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Key features you&apos;re interested in*</label>
        <div className="space-y-2">
          {['Data analytics', 'Automation', 'Integration', 'Collaboration', 'Reporting', 'Mobile access'].map((feature) => (
            <label key={feature} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.interestedFeatures.includes(feature)}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      interestedFeatures: [...formData.interestedFeatures, feature]
                    });
                  } else {
                    setFormData({
                      ...formData,
                      interestedFeatures: formData.interestedFeatures.filter((f: string) => f !== feature)
                    });
                  }
                }}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-gray-700">{feature}</span>
            </label>
          ))}
        </div>
        {errors.interestedFeatures && <p className="mt-1 text-sm text-red-600">{errors.interestedFeatures}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Timeline for implementation</label>
        <select
          value={formData.timeline}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, timeline: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select timeline</option>
          <option value="immediately">Immediately</option>
          <option value="1-3 months">1-3 months</option>
          <option value="3-6 months">3-6 months</option>
          <option value="6-12 months">6-12 months</option>
          <option value="just exploring">Just exploring options</option>
        </select>
      </div>
    </div>
  );
};

// Form step 4: Schedule demo
const Step4 = ({ formData, setFormData, errors }: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
}) => {
  // Create date options for the next 10 business days
  const getDateOptions = () => {
    const options = [];
    const today = new Date();
    let daysAdded = 0;
    const currentDay = new Date(today);

    while (daysAdded < 10) {
      currentDay.setDate(currentDay.getDate() + 1);
      const dayOfWeek = currentDay.getDay();

      // Skip weekends (0 = Sunday, 6 = Saturday)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        const dateString = currentDay.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric'
        });
        options.push(dateString);
        daysAdded++;
      }
    }

    return options;
  };

  const dateOptions = getDateOptions();
  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Schedule Your Demo</h2>
      <p className="text-gray-600">Select a date and time that works for you.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date*</label>
        <select
          value={formData.demoDate}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, demoDate: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select a date</option>
          {dateOptions.map((date) => (
            <option key={date} value={date}>{date}</option>
          ))}
        </select>
        {errors.demoDate && <p className="mt-1 text-sm text-red-600">{errors.demoDate}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time*</label>
        <select
          value={formData.demoTime}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, demoTime: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select a time</option>
          {timeSlots.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        {errors.demoTime && <p className="mt-1 text-sm text-red-600">{errors.demoTime}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Time Zone*</label>
        <select
          value={formData.timeZone}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, timeZone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        >
          <option value="">Select your time zone</option>
          <option value="ET">Eastern Time (ET)</option>
          <option value="CT">Central Time (CT)</option>
          <option value="MT">Mountain Time (MT)</option>
          <option value="PT">Pacific Time (PT)</option>
          <option value="GMT">Greenwich Mean Time (GMT)</option>
          <option value="CET">Central European Time (CET)</option>
          <option value="IST">India Standard Time (IST)</option>
        </select>
        {errors.timeZone && <p className="mt-1 text-sm text-red-600">{errors.timeZone}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Participants</label>
        <textarea
          value={formData.additionalParticipants}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, additionalParticipants: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          rows={2}
          placeholder="List email addresses of team members who should join the demo"
        ></textarea>
      </div>
    </div>
  );
};

// Form step 5: Review and confirm
const Step5 = ({ formData }: { formData: FormData }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Review Your Information</h2>
        <p className="text-gray-600">Please confirm that all details are correct.</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="font-medium text-lg text-blue-600 mb-4">Personal Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="font-medium">{formData.fullName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="font-medium">{formData.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="font-medium">{formData.phone || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Job Title</p>
            <p className="font-medium">{formData.jobTitle}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="font-medium text-lg text-blue-600 mb-4">Company Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Company Name</p>
            <p className="font-medium">{formData.companyName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Company Size</p>
            <p className="font-medium">{formData.companySize}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Industry</p>
            <p className="font-medium">{formData.industry}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Website</p>
            <p className="font-medium">{formData.website || 'Not provided'}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="font-medium text-lg text-blue-600 mb-4">Project Requirements</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500">Problem Statement</p>
            <p className="font-medium">{formData.problemStatement}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Solution</p>
            <p className="font-medium">{formData.currentSolution || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Interested Features</p>
            <p className="font-medium">{formData.interestedFeatures.join(', ') || 'None selected'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Timeline</p>
            <p className="font-medium">{formData.timeline || 'Not specified'}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="font-medium text-lg text-blue-600 mb-4">Demo Details</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Date</p>
            <p className="font-medium">{formData.demoDate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Time</p>
            <p className="font-medium">{formData.demoTime} {formData.timeZone}</p>
          </div>
          <div className="col-span-2">
            <p className="text-sm text-gray-500">Additional Participants</p>
            <p className="font-medium">{formData.additionalParticipants || 'None'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Success component after form submission
const Success = () => {
  return (
    <div className="text-center py-12 px-4">
      <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Demo Successfully Scheduled!</h2>
      <p className="text-xl text-gray-600 mb-8">Thank you for your interest in our product.</p>
      <div className="max-w-md mx-auto bg-blue-50 rounded-lg p-6 border border-blue-100">
        <p className="text-gray-700 mb-4">
          We&apos;ve sent a confirmation email with all the details. Our team is looking forward to showing you how our solution can help solve your challenges.
        </p>
        <p className="text-gray-700">
          If you need to reschedule or have any questions before your demo, please contact us at <span className="text-blue-600 font-medium">support@ourproduct.com</span>
        </p>
      </div>
    </div>
  );
};

// Main form component
const DemoBookingForm = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Initial form state
  const [formData, setFormData] = useState<FormData>({
    // Step 1
    fullName: '',
    email: '',
    phone: '',
    jobTitle: '',

    // Step 2
    companyName: '',
    companySize: '',
    industry: '',
    website: '',

    // Step 3
    problemStatement: '',
    currentSolution: '',
    interestedFeatures: [],
    timeline: '',

    // Step 4
    demoDate: '',
    demoTime: '',
    timeZone: '',
    additionalParticipants: ''
  });

  // Validation function
  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    if (step === 0) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';
    }

    else if (step === 1) {
      if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
      if (!formData.companySize) newErrors.companySize = 'Please select company size';
      if (!formData.industry) newErrors.industry = 'Please select industry';
    }

    else if (step === 2) {
      if (!formData.problemStatement.trim()) newErrors.problemStatement = 'Please describe your challenge';
      if (formData.interestedFeatures.length === 0) newErrors.interestedFeatures = 'Please select at least one feature';
    }

    else if (step === 3) {
      if (!formData.demoDate) newErrors.demoDate = 'Please select a date';
      if (!formData.demoTime) newErrors.demoTime = 'Please select a time';
      if (!formData.timeZone) newErrors.timeZone = 'Please select your time zone';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  // Handle previous step
  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo(0, 0);
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsSubmitted(true);
      } else {
        alert('Failed to send email.');
      }
    } catch {
      alert('An error occurred.');
    }
  };

  // Render the appropriate step
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step1 formData={formData} setFormData={setFormData} errors={errors} />;
      case 1:
        return <Step2 formData={formData} setFormData={setFormData} errors={errors} />;
      case 2:
        return <Step3 formData={formData} setFormData={setFormData} errors={errors} />;
      case 3:
        return <Step4 formData={formData} setFormData={setFormData} errors={errors} />;
      case 4:
        return <Step5 formData={formData} />;
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return <Success />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <StepIndicator currentStep={currentStep} totalSteps={5} />
        <form onSubmit={handleSubmit}>
          {renderStep()}

          <div className="mt-8 flex justify-between">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Previous
              </button>
            )}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="ml-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Schedule Demo
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default DemoBookingForm;