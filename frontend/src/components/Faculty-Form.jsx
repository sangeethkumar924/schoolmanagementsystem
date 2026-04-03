import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

export function FacultyForm({ initialData = {}, onSubmit, loading = false }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    specialization: [],
    maxHoursPerWeek: 20,
    availability: daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {}),
    preferences: { preferredTimeSlots: [], avoidTimeSlots: [] }
  });

  const [specializationInput, setSpecializationInput] = useState("");
  const [timeSlotInput, setTimeSlotInput] = useState({ day: "", start: "", end: "" });
  const [preferredInput, setPreferredInput] = useState("");
  const [avoidInput, setAvoidInput] = useState("");

  // ✅ FIXED: The useEffect now depends on the unique ID of the faculty member.
  // This prevents it from re-running and overwriting state on every render.
  useEffect(() => {
    if (initialData?._id) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        department: initialData.department || "",
        specialization: initialData.specialization || [],
        maxHoursPerWeek: initialData.maxHoursPerWeek || 20,
        // Ensure availability is a complete object even if some days are missing in the DB
        availability: daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: initialData.availability?.[day] || [] }), {}),
        preferences: initialData.preferences || { preferredTimeSlots: [], avoidTimeSlots: [] }
      });
    } else {
      // Reset form for "Add New" case
       setFormData({
        name: "",
        email: "",
        department: "",
        specialization: [],
        maxHoursPerWeek: 20,
        availability: daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {}),
        preferences: { preferredTimeSlots: [], avoidTimeSlots: [] }
      });
    }
  }, [initialData?._id]); // <-- THE KEY CHANGE IS HERE

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const addSpecialization = () => {
    const spec = specializationInput.trim();
    if (spec && !formData.specialization.includes(spec)) {
      setFormData((prev) => ({ ...prev, specialization: [...prev.specialization, spec] }));
      setSpecializationInput("");
    }
  };

  const removeSpecialization = (spec) => {
    setFormData((prev) => ({ ...prev, specialization: prev.specialization.filter((s) => s !== spec) }));
  };

  const addTimeSlot = () => {
    const { day, start, end } = timeSlotInput;
    if (!day || !start || !end) return;
    setFormData((prev) => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: [...prev.availability[day], { start, end }]
      }
    }));
    setTimeSlotInput({ day: "", start: "", end: "" });
  };

  const removeTimeSlot = (day, index) => {
    setFormData((prev) => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: prev.availability[day].filter((_, i) => i !== index)
      }
    }));
  };

  const addPreference = (type, value) => {
    if (!value.trim()) return;
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [type]: [...prev.preferences[type], value.trim()]
      }
    }));
    type === "preferredTimeSlots" ? setPreferredInput("") : setAvoidInput("");
  };

  const removePreference = (type, index) => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [type]: prev.preferences[type].filter((_, i) => i !== index)
      }
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Name *</Label>
          <Input 
            value={formData.name} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
            required 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
          />
        </div>
        <div className="space-y-3">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Email *</Label>
          <Input 
            type="email" 
            value={formData.email} 
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
            required 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Department *</Label>
          <Input 
            value={formData.department} 
            onChange={(e) => setFormData({ ...formData, department: e.target.value })} 
            required 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
          />
        </div>

        <div className="space-y-3">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Max Hours/Week *</Label>
          <Input 
            type="number" 
            value={formData.maxHoursPerWeek} 
            onChange={(e) => setFormData({ ...formData, maxHoursPerWeek: Number(e.target.value) })} 
            min={1} 
            max={40} 
            required 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
          />
        </div>
      </div>

      {/* Specialization */}
      <div className="space-y-4">
        <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Specializations</Label>
        <div className="flex gap-3">
          <Input 
            value={specializationInput} 
            onChange={(e) => setSpecializationInput(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSpecialization())}
            placeholder="Enter a specialization"
            className="flex-1 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
          />
          <Button 
            type="button" 
            onClick={addSpecialization} 
            variant="outline"
            className="bg-slate-800/50 text-slate-200 border-slate-600/50 hover:bg-slate-700/50 hover:text-white rounded-xl px-6 transition-all duration-300"
          >
            Add
          </Button>
        </div>
        {formData.specialization.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {formData.specialization.map((spec) => (
              <Badge key={spec} variant="secondary" className="flex items-center gap-1.5 py-1 px-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm border border-emerald-400/30 text-emerald-100 rounded-xl hover:from-emerald-500/30 hover:to-teal-500/30 transition-all duration-300">
                  {spec}
                  <button type="button" onClick={() => removeSpecialization(spec)} className="ml-1 rounded-full hover:bg-black/30 p-0.5 transition-colors">
                      <X className="h-3 w-3 text-emerald-200 hover:text-white" />
                  </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Availability */}
      <div className="space-y-4">
        <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Availability</Label>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <select 
            value={timeSlotInput.day} 
            onChange={(e) => setTimeSlotInput({ ...timeSlotInput, day: e.target.value })} 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50 appearance-none cursor-pointer"
          >
            <option value="" className="bg-slate-800 text-white">Select Day</option>
            {daysOfWeek.map((d) => <option key={d} value={d} className="bg-slate-800 text-white">{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
          </select>
          <Input 
            type="time" 
            value={timeSlotInput.start} 
            onChange={(e) => setTimeSlotInput({ ...timeSlotInput, start: e.target.value })} 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50 style-color-scheme-dark"
          />
          <Input 
            type="time" 
            value={timeSlotInput.end} 
            onChange={(e) => setTimeSlotInput({ ...timeSlotInput, end: e.target.value })} 
            className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50 style-color-scheme-dark"
          />
          <Button 
            type="button" 
            onClick={addTimeSlot} 
            variant="outline"
            className="w-full bg-slate-800/50 text-slate-200 border-slate-600/50 hover:bg-slate-700/50 hover:text-white rounded-xl py-3 transition-all duration-300"
          >
            Add Slot
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-2">
          {daysOfWeek.flatMap((day) =>
            formData.availability[day]?.map((slot, idx) => (
              <Badge key={`${day}-${idx}`} variant="secondary" className="flex items-center gap-1.5 py-1 px-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-blue-400/30 text-blue-100 rounded-xl hover:from-blue-500/30 hover:to-cyan-500/30 transition-all duration-300">
                {day.charAt(0).toUpperCase() + day.slice(1)}: {slot.start}-{slot.end}
                  <button type="button" className="ml-1 rounded-full hover:bg-black/30 p-0.5" onClick={() => removeTimeSlot(day, idx)}>
                    <X className="h-3 w-3 text-blue-200 hover:text-white" />
                  </button>
              </Badge>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Preferred Preferences */}
        <div className="space-y-4">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Preferred Time Slots (e.g., "Morning")</Label>
          <div className="flex gap-3">
            <Input 
              value={preferredInput} 
              onChange={(e) => setPreferredInput(e.target.value)} 
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addPreference("preferredTimeSlots", preferredInput))}
              className="flex-1 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
            />
            <Button 
              type="button" 
              onClick={() => addPreference("preferredTimeSlots", preferredInput)} 
              variant="outline"
              className="bg-slate-800/50 text-slate-200 border-slate-600/50 hover:bg-slate-700/50 hover:text-white rounded-xl px-6 transition-all duration-300"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {formData.preferences.preferredTimeSlots.map((slot, idx) => (
              <Badge key={idx} variant="secondary" className="flex items-center gap-1.5 py-1 px-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-green-400/30 text-green-100 rounded-xl hover:from-green-500/30 hover:to-emerald-500/30 transition-all duration-300">
                {slot}
                <button type="button" className="ml-1 rounded-full hover:bg-black/30 p-0.5" onClick={() => removePreference("preferredTimeSlots", idx)}>
                    <X className="h-3 w-3 text-green-200 hover:text-white" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        {/* Avoid Preferences */}
        <div className="space-y-4">
          <Label className="block text-sm font-semibold text-slate-200 tracking-wide">Avoid Time Slots (e.g., "Friday")</Label>
          <div className="flex gap-3">
            <Input 
              value={avoidInput} 
              onChange={(e) => setAvoidInput(e.target.value)} 
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addPreference("avoidTimeSlots", avoidInput))}
              className="flex-1 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 hover:bg-slate-800/50"
            />
            <Button 
              type="button" 
              onClick={() => addPreference("avoidTimeSlots", avoidInput)} 
              variant="outline"
              className="bg-slate-800/50 text-slate-200 border-slate-600/50 hover:bg-slate-700/50 hover:text-white rounded-xl px-6 transition-all duration-300"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {formData.preferences.avoidTimeSlots.map((slot, idx) => (
              <Badge key={idx} variant="secondary" className="flex items-center gap-1.5 py-1 px-3 bg-gradient-to-r from-red-500/20 to-rose-500/20 backdrop-blur-sm border border-red-400/30 text-red-100 rounded-xl hover:from-red-500/30 hover:to-rose-500/30 transition-all duration-300">
                {slot}
                <button type="button" className="ml-1 rounded-full hover:bg-black/30 p-0.5" onClick={() => removePreference("avoidTimeSlots", idx)}>
                    <X className="h-3 w-3 text-red-200 hover:text-white" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6">
        <Button 
          type="submit" 
          disabled={loading} 
          className="w-full sm:w-auto bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-600/25 hover:shadow-xl hover:shadow-cyan-600/30 transition-all duration-300 px-8 py-3 rounded-xl font-semibold tracking-wide hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border border-cyan-500/30 backdrop-blur-sm"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </div>
          ) : (
            initialData?._id ? "Update Faculty" : "Save Faculty"
          )}
        </Button>
      </div>
    </form>
  );
}

