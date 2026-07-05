import { useState } from "react";
import { StudentProfile } from "../types";
import { User, Edit2, Check, Plus, Trash2, Award, Briefcase, GraduationCap, Code } from "lucide-react";

interface StudentProfileViewProps {
  profile: StudentProfile;
  onUpdateProfile: (profile: StudentProfile) => void;
}

export default function StudentProfileView({ profile, onUpdateProfile }: StudentProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  // Local edit states
  const [name, setName] = useState(profile.name);
  const [regNo, setRegNo] = useState(profile.registerNumber);
  const [dept, setDept] = useState(profile.department);
  const [year, setYear] = useState(profile.year);
  const [cgpa, setCgpa] = useState(profile.cgpa);
  const [arrears, setArrears] = useState(profile.standingArrears);
  const [gradYear, setGradYear] = useState(profile.graduationYear);
  const [resumeStatus, setResumeStatus] = useState(profile.resumeStatus);

  // Skill states
  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [newSkill, setNewSkill] = useState("");

  const [languages, setLanguages] = useState<string[]>(profile.programmingLanguages);
  const [newLang, setNewLang] = useState("");

  const [certs, setCerts] = useState<string[]>(profile.certifications);
  const [newCert, setNewCert] = useState("");

  const [internships, setInternships] = useState<string[]>(profile.internships);
  const [newInternship, setNewInternship] = useState("");

  // Projects states
  const [projects, setProjects] = useState(profile.projects);
  const [newProjTitle, setNewProjTitle] = useState("");
  const [newProjDesc, setNewProjDesc] = useState("");
  const [newProjTech, setNewProjTech] = useState("");

  const handleSave = () => {
    onUpdateProfile({
      name,
      registerNumber: regNo,
      department: dept,
      year: Number(year),
      cgpa: Number(cgpa),
      standingArrears: Number(arrears),
      graduationYear: Number(gradYear),
      resumeStatus,
      skills,
      programmingLanguages: languages,
      certifications: certs,
      internships,
      projects,
      resumeText: profile.resumeText // keep original
    });
    setIsEditing(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addLang = () => {
    if (newLang.trim() && !languages.includes(newLang.trim())) {
      setLanguages([...languages, newLang.trim()]);
      setNewLang("");
    }
  };

  const removeLang = (index: number) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  const addCert = () => {
    if (newCert.trim() && !certs.includes(newCert.trim())) {
      setCerts([...certs, newCert.trim()]);
      setNewCert("");
    }
  };

  const removeCert = (index: number) => {
    setCerts(certs.filter((_, i) => i !== index));
  };

  const addInternship = () => {
    if (newInternship.trim() && !internships.includes(newInternship.trim())) {
      setInternships([...internships, newInternship.trim()]);
      setNewInternship("");
    }
  };

  const removeInternship = (index: number) => {
    setInternships(internships.filter((_, i) => i !== index));
  };

  const addProject = () => {
    if (newProjTitle.trim() && newProjDesc.trim()) {
      const techArray = newProjTech.split(",").map(t => t.trim()).filter(t => t.length > 0);
      setProjects([...projects, {
        title: newProjTitle.trim(),
        description: newProjDesc.trim(),
        technologies: techArray
      }]);
      setNewProjTitle("");
      setNewProjDesc("");
      setNewProjTech("");
    }
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md text-white shadow-lg">
      <div className="flex justify-between items-center pb-5 border-b border-white/10 mb-6">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            Student Academic Profile
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Manage details used for campus placement eligibility checks and resumes.</p>
        </div>
        
        {isEditing ? (
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2.5 rounded-xl font-bold shadow-md transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            Save Profile
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 text-blue-300 text-xs px-4 py-2.5 rounded-xl font-bold border border-white/10 transition-all cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Basic Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/60 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            ) : (
              <p className="text-xs font-semibold text-white bg-white/5 border border-white/5 p-2.5 rounded-xl">{profile.name}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Register Number</label>
            {isEditing ? (
              <input
                type="text"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/60 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            ) : (
              <p className="text-xs font-mono text-slate-300 bg-white/5 border border-white/5 p-2.5 rounded-xl">{profile.registerNumber}</p>
            )}
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department / Stream</label>
            {isEditing ? (
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option className="bg-slate-900" value="Computer Science and Engineering">Computer Science and Engineering</option>
                <option className="bg-slate-900" value="Information Technology">Information Technology</option>
                <option className="bg-slate-900" value="Electronics and Communication Engineering">Electronics and Communication Engineering</option>
                <option className="bg-slate-900" value="Electrical and Electronics Engineering">Electrical and Electronics Engineering</option>
                <option className="bg-slate-900" value="Mechanical Engineering">Mechanical Engineering</option>
                <option className="bg-slate-900" value="Civil Engineering">Civil Engineering</option>
              </select>
            ) : (
              <p className="text-xs font-semibold text-white bg-white/5 border border-white/5 p-2.5 rounded-xl">{profile.department}</p>
            )}
          </div>
        </div>

        {/* Academic Standings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Current CGPA
            </label>
            {isEditing ? (
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={cgpa}
                onChange={(e) => setCgpa(Number(e.target.value))}
                className="w-full text-xs p-2 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            ) : (
              <p className="text-base font-extrabold text-white p-1 font-mono">{profile.cgpa.toFixed(2)} / 10.0</p>
            )}
            <p className="text-[10px] text-slate-400">Main eligibility threshold</p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Standing Arrears
            </label>
            {isEditing ? (
              <input
                type="number"
                min="0"
                max="20"
                value={arrears}
                onChange={(e) => setArrears(Number(e.target.value))}
                className="w-full text-xs p-2 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            ) : (
              <p className={`text-base font-extrabold p-1 font-mono ${profile.standingArrears > 0 ? "text-amber-400" : "text-emerald-400"}`}>
                {profile.standingArrears} Arrears
              </p>
            )}
            <p className="text-[10px] text-slate-400">Active backlog count</p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Graduation Year</label>
            {isEditing ? (
              <input
                type="number"
                value={gradYear}
                onChange={(e) => setGradYear(Number(e.target.value))}
                className="w-full text-xs p-2 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            ) : (
              <p className="text-base font-extrabold text-white p-1 font-mono">{profile.graduationYear}</p>
            )}
            <p className="text-[10px] text-slate-400">Target drive batch</p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Resume Verification</label>
            {isEditing ? (
              <select
                value={resumeStatus}
                onChange={(e: any) => setResumeStatus(e.target.value)}
                className="w-full text-xs p-2 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Not Uploaded">Not Uploaded</option>
                <option value="Draft">Draft</option>
                <option value="Under Review">Under Review</option>
                <option value="Approved">Approved</option>
              </select>
            ) : (
              <p className="p-1">
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase inline-block border ${
                  profile.resumeStatus === "Approved" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                  profile.resumeStatus === "Under Review" ? "bg-blue-500/20 text-blue-300 border-blue-500/30" :
                  profile.resumeStatus === "Draft" ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-rose-500/20 text-rose-300 border-rose-500/30"
                }`}>
                  {profile.resumeStatus}
                </span>
              </p>
            )}
            <p className="text-[10px] text-slate-400">Approved states are final</p>
          </div>
        </div>

        {/* Programming languages and Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Programming Languages */}
          <div className="space-y-3 border border-white/10 rounded-2xl p-4.5 bg-white/5 shadow-md backdrop-blur-sm">
            <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Code className="w-4 h-4 text-blue-400" />
              Programming Languages
            </h4>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Kotlin, C#"
                  value={newLang}
                  onChange={(e) => setNewLang(e.target.value)}
                  className="flex-1 text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addLang())}
                />
                <button
                  onClick={addLang}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Add
                </button>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {languages.map((lang, index) => (
                <span key={lang} className="bg-white/10 border border-white/15 text-slate-200 text-xs px-3 py-1 rounded-xl flex items-center gap-1">
                  {lang}
                  {isEditing && (
                    <button onClick={() => removeLang(index)} className="text-rose-400 hover:text-rose-300 font-bold ml-1.5 text-xs">
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Technical / Professional Skills */}
          <div className="space-y-3 border border-white/10 rounded-2xl p-4.5 bg-white/5 shadow-md backdrop-blur-sm">
            <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Code className="w-4 h-4 text-blue-400" />
              Frameworks & Domain Skills
            </h4>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. AWS Cloud, Machine Learning"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="flex-1 text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <button
                  onClick={addSkill}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Add
                </button>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {skills.map((skill, index) => (
                <span key={skill} className="bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-xl flex items-center gap-1">
                  {skill}
                  {isEditing && (
                    <button onClick={() => removeSkill(index)} className="text-rose-400 hover:text-rose-300 font-bold ml-1.5 text-xs">
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications and Internships */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Certifications */}
          <div className="space-y-3 border border-white/10 rounded-2xl p-4.5 bg-white/5 shadow-md backdrop-blur-sm">
            <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-400" />
              Professional Certifications
            </h4>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. AWS Cloud Practitioner"
                  value={newCert}
                  onChange={(e) => setNewCert(e.target.value)}
                  className="flex-1 text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCert())}
                />
                <button
                  onClick={addCert}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Add
                </button>
              </div>
            )}
            <div className="space-y-1.5 pt-1">
              {certs.length > 0 ? (
                certs.map((cert, index) => (
                  <div key={cert} className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs p-2.5 rounded-xl flex justify-between items-center">
                    <span className="font-semibold">{cert}</span>
                    {isEditing && (
                      <button onClick={() => removeCert(index)} className="text-rose-400 hover:text-rose-300 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No professional certifications listed.</p>
              )}
            </div>
          </div>

          {/* Internships */}
          <div className="space-y-3 border border-white/10 rounded-2xl p-4.5 bg-white/5 shadow-md backdrop-blur-sm">
            <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-400" />
              Industry Internships
            </h4>
            {isEditing && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Backend Intern at TechCorp (2 Months)"
                    value={newInternship}
                    onChange={(e) => setNewInternship(e.target.value)}
                    className="flex-1 text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    onClick={addInternship}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 rounded-xl font-bold cursor-pointer transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}
            <div className="space-y-2 pt-1">
              {internships.length > 0 ? (
                internships.map((intern, index) => (
                  <div key={intern} className="bg-white/5 border border-white/10 text-slate-300 text-xs p-2.5 rounded-xl flex justify-between items-start gap-4">
                    <span className="leading-relaxed">{intern}</span>
                    {isEditing && (
                      <button onClick={() => removeInternship(index)} className="text-rose-400 hover:text-rose-300 shrink-0 mt-0.5 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No placement-relevant internship details listed.</p>
              )}
            </div>
          </div>
        </div>

        {/* Academic Projects */}
        <div className="border border-white/10 rounded-2xl p-5 bg-white/5 shadow-lg backdrop-blur-md space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
            <Briefcase className="w-4 h-4 text-blue-400" />
            Key Projects
          </h4>

          {isEditing && (
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3 shadow-inner">
              <h5 className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Add New Project</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Project Title (e.g. Chatbot platform)"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Tech Stack (comma separated, e.g. React, Node, Firebase)"
                  value={newProjTech}
                  onChange={(e) => setNewProjTech(e.target.value)}
                  className="text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <textarea
                placeholder="Brief project description and achievements..."
                value={newProjDesc}
                onChange={(e) => setNewProjDesc(e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addProject}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-sm"
              >
                Add Project Card
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.length > 0 ? (
              projects.map((proj, index) => (
                <div key={proj.title} className="border border-white/10 rounded-2xl p-4.5 flex flex-col justify-between hover:bg-white/10 transition-all bg-white/5">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-sm text-white">{proj.title}</h5>
                      {isEditing && (
                        <button onClick={() => removeProject(index)} className="text-rose-400 hover:text-rose-300 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">{proj.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-2 border-t border-white/5">
                    {proj.technologies.map(tech => (
                      <span key={tech} className="bg-white/10 text-slate-300 text-[9px] font-mono px-2 py-0.5 rounded uppercase tracking-wider border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic md:col-span-2">No key projects added.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
