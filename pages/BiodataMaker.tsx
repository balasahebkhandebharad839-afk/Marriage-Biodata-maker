import React, { useState, useEffect, useRef } from 'react';
import { Upload, Printer, Download, RefreshCcw, CheckCircle, FileDown } from 'lucide-react';
import { BiodataState, INITIAL_STATE } from '../types';
import FormField from '../components/FormField';

const BiodataMaker: React.FC = () => {
  const [formData, setFormData] = useState<BiodataState>(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form'); // For mobile
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-calculate age
  useEffect(() => {
    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData(prev => ({ ...prev, age: age.toString() }));
    }
  }, [formData.dob]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.getElementById('biodata-preview');
    // @ts-ignore
    const html2pdf = window.html2pdf;

    if (element && html2pdf) {
        setIsGenerating(true);
        const opt = {
            margin: 0,
            filename: `${formData.fullName.replace(/\s+/g, '_') || 'Biodata'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            setIsGenerating(false);
        }).catch((err: any) => {
            console.error(err);
            setIsGenerating(false);
            alert("Error generating PDF. Please try the Print option.");
        });
    } else {
        alert("PDF generator library not loaded. Please use the Print button.");
        handlePrint();
    }
  };

  const handleReset = () => {
    if(window.confirm("Are you sure you want to clear all data?")) {
        setFormData(INITIAL_STATE);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('preview');
    // Scroll to top to ensure the user sees the preview/tabs on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Mobile Tab Switcher */}
      <div className="md:hidden flex mb-6 rounded-lg bg-white shadow overflow-hidden no-print">
        <button
          className={`flex-1 py-3 text-sm font-medium ${activeTab === 'form' ? 'bg-maroon-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          onClick={() => setActiveTab('form')}
        >
          Edit Details
        </button>
        <button
          className={`flex-1 py-3 text-sm font-medium ${activeTab === 'preview' ? 'bg-maroon-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          onClick={() => setActiveTab('preview')}
        >
          Preview Biodata
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form Section */}
        <div className={`lg:w-1/2 ${activeTab === 'form' ? 'block' : 'hidden'} lg:block no-print`}>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 font-serif border-b-2 border-maroon-500 pb-2 inline-block">
                Enter Details
                </h2>
                <button 
                    onClick={handleReset}
                    type="button"
                    className="text-sm text-red-600 hover:text-red-800 flex items-center"
                >
                    <RefreshCcw className="w-4 h-4 mr-1"/> Reset
                </button>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Photo Upload */}
              <div className="mb-6 bg-gray-50 p-4 rounded-md border border-dashed border-gray-300 text-center">
                <div className="flex flex-col items-center">
                    {formData.photoUrl ? (
                         <img src={formData.photoUrl} alt="Preview" className="h-32 w-32 object-cover rounded-full mb-2 border-4 border-white shadow-md" />
                    ) : (
                        <div className="h-32 w-32 rounded-full bg-gray-200 flex items-center justify-center mb-2">
                            <span className="text-gray-400">No Photo</span>
                        </div>
                    )}
                  
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Photo
                  </button>
                </div>
              </div>

              {/* Sections */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-maroon-800 bg-maroon-50 p-2 rounded">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
                  <FormField 
                    label="Gender" 
                    name="gender" 
                    type="select" 
                    value={formData.gender} 
                    onChange={handleChange} 
                    options={['Male', 'Female']} 
                  />
                  <FormField label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} />
                  <FormField label="Age" name="age" value={formData.age} onChange={handleChange} placeholder="Auto-calculated" />
                  <FormField label="Height" name="height" value={formData.height} onChange={handleChange} placeholder="e.g. 5' 9''" />
                  <FormField label="Weight" name="weight" value={formData.weight} onChange={handleChange} placeholder="e.g. 70 kg" />
                  <FormField label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} />
                  <FormField 
                    label="Marital Status" 
                    name="maritalStatus" 
                    type="select" 
                    value={formData.maritalStatus} 
                    onChange={handleChange} 
                    options={['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce']} 
                  />
                  <FormField label="Religion" name="religion" value={formData.religion} onChange={handleChange} />
                  <FormField label="Caste" name="caste" value={formData.caste} onChange={handleChange} />
                  <FormField label="Sub Caste" name="subCaste" value={formData.subCaste} onChange={handleChange} />
                </div>

                <h3 className="text-lg font-semibold text-maroon-800 bg-maroon-50 p-2 rounded">Education & Career</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField label="Highest Qualification" name="education" value={formData.education} onChange={handleChange} className="md:col-span-2" />
                    <FormField label="Occupation/Job Title" name="occupation" value={formData.occupation} onChange={handleChange} />
                    <FormField label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} />
                    <FormField label="Annual Income" name="income" value={formData.income} onChange={handleChange} />
                </div>

                <h3 className="text-lg font-semibold text-maroon-800 bg-maroon-50 p-2 rounded">Family Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Father's Name" name="fatherName" value={formData.fatherName} onChange={handleChange} />
                  <FormField label="Father's Occupation" name="fatherOccupation" value={formData.fatherOccupation} onChange={handleChange} />
                  <FormField label="Mother's Name" name="motherName" value={formData.motherName} onChange={handleChange} />
                  <FormField label="Mother's Occupation" name="motherOccupation" value={formData.motherOccupation} onChange={handleChange} />
                  <FormField label="No. of Brothers" name="brothers" value={formData.brothers} onChange={handleChange} type="number" />
                  <FormField label="No. of Sisters" name="sisters" value={formData.sisters} onChange={handleChange} type="number" />
                  <FormField 
                    label="Family Type" 
                    name="familyType" 
                    type="select" 
                    value={formData.familyType} 
                    onChange={handleChange} 
                    options={['Nuclear', 'Joint']} 
                  />
                  <FormField 
                    label="Family Values" 
                    name="familyValues" 
                    type="select" 
                    value={formData.familyValues} 
                    onChange={handleChange} 
                    options={['Traditional', 'Moderate', 'Liberal']} 
                  />
                </div>

                <h3 className="text-lg font-semibold text-maroon-800 bg-maroon-50 p-2 rounded">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Mobile Number" name="mobile" value={formData.mobile} onChange={handleChange} />
                  <FormField label="Email Address" name="email" value={formData.email} onChange={handleChange} type="email" />
                  <FormField label="City" name="city" value={formData.city} onChange={handleChange} />
                  <FormField label="State" name="state" value={formData.state} onChange={handleChange} />
                  <FormField label="Full Address" name="address" type="textarea" value={formData.address} onChange={handleChange} className="md:col-span-2" />
                </div>

                <h3 className="text-lg font-semibold text-maroon-800 bg-maroon-50 p-2 rounded">Additional Details</h3>
                <div className="gap-4">
                  <FormField label="Hobbies" name="hobbies" type="textarea" value={formData.hobbies} onChange={handleChange} />
                  <FormField label="Expectations from Partner" name="expectations" type="textarea" value={formData.expectations} onChange={handleChange} />
                </div>

                {/* Submit / Generate Button */}
                <div className="pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-maroon-700 hover:bg-maroon-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500 md:text-lg transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Generate & Preview Biodata
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Preview Section */}
        <div className={`lg:w-1/2 ${activeTab === 'preview' ? 'block' : 'hidden'} lg:block`}>
          <div className="sticky top-24">
             {/* Toolbar */}
             <div className="bg-white p-4 rounded-t-lg shadow border-b border-gray-200 flex justify-between items-center no-print">
                <h3 className="font-semibold text-gray-700">Preview</h3>
                <div className="flex space-x-2">
                    <button
                        onClick={handleDownload}
                        disabled={isGenerating}
                        className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${isGenerating ? 'bg-green-600 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
                    >
                        {isGenerating ? (
                            <span className="inline-flex items-center"><RefreshCcw className="w-4 h-4 mr-2 animate-spin"/> Processing...</span>
                        ) : (
                            <span className="inline-flex items-center"><FileDown className="w-4 h-4 mr-2" /> Download PDF</span>
                        )}
                    </button>
                    <button
                        onClick={handlePrint}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500"
                    >
                        <Printer className="w-4 h-4 mr-2" />
                        Print
                    </button>
                </div>
             </div>

             {/* Biodata Template */}
             <div 
                id="biodata-preview" 
                className="bg-white shadow-2xl mx-auto print:shadow-none print:w-full"
                style={{ 
                    width: '210mm', 
                    minHeight: '297mm', 
                    padding: '10mm',
                }}
             >
                <div className="border-4 border-double border-gold-500 h-full p-6 relative">
                    {/* Decorative Corner Images - using CSS shapes/borders for simplicity */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-maroon-900"></div>
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-maroon-900"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-maroon-900"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-maroon-900"></div>
                    
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="text-maroon-900 text-sm font-bold tracking-widest uppercase mb-2">|| Shree Ganeshay Namah ||</div>
                        <h1 className="text-4xl font-bold text-maroon-900 font-serif mb-2">Marriage Biodata</h1>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-12 gap-6">
                        {/* Left/Top Photo Section */}
                        <div className="col-span-12 md:col-span-4 flex flex-col items-center">
                            {formData.photoUrl ? (
                                <img 
                                    src={formData.photoUrl} 
                                    alt="Profile" 
                                    className="w-48 h-56 object-cover border-4 border-gold-400 shadow-md mb-4"
                                />
                            ) : (
                                <div className="w-48 h-56 bg-gray-100 border-4 border-gold-400 flex items-center justify-center text-gray-400 mb-4">
                                    No Photo
                                </div>
                            )}
                        </div>

                        {/* Right Details Section */}
                        <div className="col-span-12 md:col-span-8">
                            <Section title="Personal Details">
                                <Row label="Name" value={formData.fullName} />
                                <Row label="Date of Birth" value={formData.dob} />
                                <Row label="Time of Birth" value="" /> 
                                <Row label="Height" value={formData.height} />
                                <Row label="Religion" value={formData.religion} />
                                <Row label="Caste" value={formData.caste} />
                                <Row label="Marital Status" value={formData.maritalStatus} />
                            </Section>

                            <Section title="Education & Occupation">
                                <Row label="Education" value={formData.education} />
                                <Row label="Occupation" value={formData.occupation} />
                                {formData.companyName && <Row label="Company" value={formData.companyName} />}
                                {formData.income && <Row label="Income" value={formData.income} />}
                            </Section>

                            <Section title="Family Details">
                                <Row label="Father" value={formData.fatherName} />
                                {formData.fatherOccupation && <Row label="Father's Occ." value={formData.fatherOccupation} />}
                                <Row label="Mother" value={formData.motherName} />
                                {formData.motherOccupation && <Row label="Mother's Occ." value={formData.motherOccupation} />}
                                <Row label="Siblings" value={`${formData.brothers} Brother(s), ${formData.sisters} Sister(s)`} />
                                <Row label="Family Type" value={formData.familyType} />
                            </Section>

                            <Section title="Contact Details">
                                <Row label="Contact No." value={formData.mobile} />
                                <Row label="Email" value={formData.email} />
                                <Row label="Address" value={`${formData.address}, ${formData.city}, ${formData.state}`} />
                            </Section>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Components for Preview
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-maroon-900 border-b border-gold-400 mb-3 pb-1 font-serif uppercase tracking-wide">
            {title}
        </h3>
        <table className="w-full text-sm">
            <tbody>{children}</tbody>
        </table>
    </div>
);

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => {
    if (!value) return null;
    return (
        <tr className="align-top">
            <td className="w-1/3 py-1 font-semibold text-gray-700">{label}</td>
            <td className="w-5 py-1 text-center text-gray-500">:</td>
            <td className="py-1 text-gray-900 font-medium">{value}</td>
        </tr>
    );
};

export default BiodataMaker;