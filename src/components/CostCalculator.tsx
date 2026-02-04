import { useState } from "react";
import { ArrowRight, ArrowLeft, Check, Home, DoorOpen, Package, Ruler, Calculator, Layout, MessageSquare, Phone, Shield, Zap, CreditCard, Award, Maximize, GripHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";

type CalculatorType = "full-home" | "kitchen" | "wardrobe";

interface Step {
  title: string;
  icon: React.ElementType;
}

// Data for Full Home (Restored)
const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"];
const roomOptions = ["Living Room", "Master Bedroom", "Bedroom 2", "Bedroom 3", "Kitchen", "Dining Room", "Study Room", "Pooja Room"];

// Data for Kitchen (New & Updated with Images)
const kitchenLayouts = [
  { id: "l-shaped", name: "L-shaped", icon: Layout, image: "/images/layouts/l_shape.png" },
  { id: "straight", name: "Straight", icon: Layout, image: "/images/layouts/straight.png" },
  { id: "u-shaped", name: "U-shaped", icon: Layout, image: "/images/layouts/u_shape.png" },
  { id: "parallel", name: "Parallel", icon: Layout, image: "/images/layouts/parallel.png" },
];

const packageOptions = [
  { name: "Essentials", description: "Quality basics for budget-conscious homeowners", price: "₹₹" },
  { name: "Premium", description: "Premium materials with refined finishes", price: "₹₹₹" },
  { name: "Luxe", description: "Top-tier materials and bespoke designs", price: "₹₹₹₹" },
];

// Data for Wardrobe (New)
const wardrobeTypes = [
  { id: "sliding", name: "Sliding", icon: GripHorizontal, image: "/images/wardrobes/sliding.png", description: "Space-saving sliding doors, modern look" },
  { id: "swing", name: "Swing", icon: DoorOpen, image: "/images/wardrobes/swing.png", description: "Classic hinged doors, full visibility" },
];

const wardrobeHeights = ["4 ft", "6 ft", "7 ft", "9 ft"];

const CostCalculator = () => {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  // State for selections
  const [selections, setSelections] = useState({
    bhk: "",
    rooms: [] as string[],
    layout: "",
    measurements: { a: "", b: "" }, // Kitchen
    package: "",
    area: "", // Full Home
    wardrobeType: "", // Wardrobe
    wardrobeHeight: "", // Wardrobe
    wardrobeWidth: "", // Wardrobe
  });

  const [leadDetails, setLeadDetails] = useState({ name: "", email: "", phone: "", otp: "" });
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Define steps dynamically
  const getSteps = (): Step[] => {
    if (activeCalculator === "kitchen") {
      return [
        { title: "Layout", icon: Layout },
        { title: "Size", icon: Ruler },
        { title: "Package", icon: Package },
        { title: "Quote", icon: Calculator },
      ];
    }
    if (activeCalculator === "wardrobe") {
      return [
        { title: "Type", icon: DoorOpen },
        { title: "Size", icon: Maximize },
        { title: "Material", icon: Package },
        { title: "Quote", icon: Calculator },
      ];
    }
    // Full Home
    return [
      { title: "Select BHK Type", icon: Home },
      { title: "Select Rooms", icon: DoorOpen },
      { title: "Choose Package", icon: Package },
      { title: "Enter Measurements", icon: Ruler },
    ];
  };

  const steps = getSteps();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (activeCalculator === "full-home") {
        setIsComplete(true);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      // Go back to selection menu
      setActiveCalculator(null);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelections({ bhk: "", rooms: [], layout: "", measurements: { a: "", b: "" }, package: "", area: "", wardrobeType: "", wardrobeHeight: "", wardrobeWidth: "" });
    setLeadDetails({ name: "", email: "", phone: "", otp: "" });
    setIsOtpSent(false);
    setIsOtpVerified(false);
    setIsComplete(false);
  };

  const toggleRoom = (room: string) => {
    setSelections((prev) => ({
      ...prev,
      rooms: prev.rooms.includes(room)
        ? prev.rooms.filter((r) => r !== room)
        : [...prev.rooms, room],
    }));
  };

  const canProceed = () => {
    if (activeCalculator === "full-home") {
      switch (currentStep) {
        case 0: return selections.bhk !== "";
        case 1: return selections.rooms.length > 0;
        case 2: return selections.package !== "";
        case 3: return selections.area !== "";
        default: return true;
      }
    }
    if (activeCalculator === "kitchen") {
      switch (currentStep) {
        case 0: return selections.layout !== "";
        case 1: return selections.measurements.a !== "";
        case 2: return selections.package !== "";
        case 3: return isOtpVerified;
        default: return true;
      }
    }
    if (activeCalculator === "wardrobe") {
      switch (currentStep) {
        case 0: return selections.wardrobeType !== "";
        case 1: return selections.wardrobeHeight !== "" && selections.wardrobeWidth !== "";
        case 2: return selections.package !== "";
        case 3: return isOtpVerified;
        default: return true;
      }
    }
    return true;
  };

  const calculateEstimate = () => {
    const packageMultiplier = { Essentials: 1, Premium: 1.5, Luxe: 2.2 }[selections.package] || 1;

    // Full Home Calcs
    if (activeCalculator === "full-home") {
      const basePrice = {
        "1 BHK": 200000, "2 BHK": 350000, "3 BHK": 550000, "4 BHK": 800000, "5+ BHK": 1200000,
      }[selections.bhk] || 350000;
      const roomMultiplier = Math.max(1, selections.rooms.length * 0.15 + 0.7);
      return Math.round(basePrice * packageMultiplier * roomMultiplier);
    }

    // Kitchen Calcs
    if (activeCalculator === "kitchen") {
      const lengthA = parseFloat(selections.measurements.a) || 10;
      const lengthB = parseFloat(selections.measurements.b) || 0;
      const totalLength = lengthA + lengthB || 10;
      return Math.round(totalLength * 15000 * packageMultiplier);
    }

    // Wardrobe Calcs
    if (activeCalculator === "wardrobe") {
      const height = parseFloat(selections.wardrobeHeight.replace(" ft", "")) || 7;
      const width = parseFloat(selections.wardrobeWidth) || 4;
      const sqft = height * width;
      // Base rate approx 1200 per sqft for Essentials
      return Math.round(sqft * 1200 * packageMultiplier);
    }

    return 0;
  };

  const handleSendOtp = () => {
    if (leadDetails.phone.length >= 10) {
      setIsOtpSent(true);
      alert("OTP Sent: 1234");
    }
  };

  const handleVerifyOtp = () => {
    if (leadDetails.otp === "1234") {
      setIsOtpVerified(true);
      setIsComplete(true);
    } else {
      alert("Invalid OTP");
    }
  };

  // Render Selection Cards (Entry Point)
  const renderSelectionCards = () => (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Get an estimate for your home
        </h2>
        <p className="text-muted-foreground text-lg">Calculate the approximate cost of doing up your interiors</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Full Home Card */}
        <div className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border group flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6 relative">
            <Home className="w-10 h-10 text-accent" />
            <div className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">POPULAR</div>
          </div>
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">Full Home</h3>
          <p className="text-muted-foreground mb-8">Get an approximate costing for your full home interiors.</p>
          <Button
            onClick={() => { setActiveCalculator("full-home"); handleReset(); }}
            className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold h-12 rounded-full uppercase tracking-wider"
          >
            Calculate <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Kitchen Card */}
        <div className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border group flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
            <Layout className="w-10 h-10 text-accent" />
          </div>
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">Kitchen</h3>
          <p className="text-muted-foreground mb-8">Get an approximate costing for your kitchen interior.</p>
          <Button
            onClick={() => { setActiveCalculator("kitchen"); handleReset(); }}
            className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold h-12 rounded-full uppercase tracking-wider"
          >
            Calculate <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Wardrobe Card */}
        <div className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border group flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
            <DoorOpen className="w-10 h-10 text-accent" />
          </div>
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">Wardrobe</h3>
          <p className="text-muted-foreground mb-8">Get an approximate costing for your wardrobe.</p>
          <Button
            onClick={() => { setActiveCalculator("wardrobe"); handleReset(); }}
            className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold h-12 rounded-full uppercase tracking-wider"
          >
            Calculate <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    // === FULL HOME FLOW ===
    if (activeCalculator === "full-home") {
      if (currentStep === 0) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">What is your home type?</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {bhkOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelections({ ...selections, bhk: option })}
                  className={`p-4 rounded-lg border-2 transition-all ${selections.bhk === option
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                    }`}
                >
                  <span className="font-medium text-foreground">{option}</span>
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (currentStep === 1) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Which rooms do you want to design?</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {roomOptions.map((room) => (
                <button
                  key={room}
                  onClick={() => toggleRoom(room)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm ${selections.rooms.includes(room)
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                    }`}
                >
                  {selections.rooms.includes(room) && <Check className="w-4 h-4 inline mr-1 text-accent" />}
                  {room}
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (currentStep === 2) {
        // Reusing package selections, can be extracted to function
        return renderPackageSelection();
      }
      if (currentStep === 3) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Enter your carpet area (sq. ft.)</h3>
            <div className="max-w-xs">
              <Input
                type="number"
                placeholder="e.g., 1200"
                value={selections.area}
                onChange={(e) => setSelections({ ...selections, area: e.target.value })}
                className="text-lg py-6 bg-muted"
              />
            </div>
          </div>
        );
      }
    }

    // === KITCHEN FLOW ===
    if (activeCalculator === "kitchen") {
      if (currentStep === 0) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Select the layout of your kitchen</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {kitchenLayouts.map((layout) => (
                <button
                  key={layout.id}
                  onClick={() => setSelections({ ...selections, layout: layout.id })}
                  className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${selections.layout === layout.id
                    ? "border-accent bg-accent/10 shadow-md ring-1 ring-accent"
                    : "border-border hover:border-accent hover:shadow-lg"
                    }`}
                >
                  <div className="w-full h-24 md:h-28 bg-white rounded-lg p-2 mb-2 flex items-center justify-center border border-dashed border-gray-200">
                    <img
                      src={layout.image}
                      alt={layout.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-medium text-sm md:text-base">{layout.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (currentStep === 1) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Enter measurements (ft)</h3>
            <div className="max-w-md space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Side A</label>
                  <Input
                    type="number"
                    value={selections.measurements.a}
                    onChange={(e) => setSelections({ ...selections, measurements: { ...selections.measurements, a: e.target.value } })}
                  />
                </div>
                {(selections.layout === "l-shaped" || selections.layout === "parallel" || selections.layout === "u-shaped") && (
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Side B</label>
                    <Input
                      type="number"
                      value={selections.measurements.b}
                      onChange={(e) => setSelections({ ...selections, measurements: { ...selections.measurements, b: e.target.value } })}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }
      if (currentStep === 2) {
        return renderPackageSelection();
      }
      if (currentStep === 3) {
        return renderLeadForm();
      }
    }

    // === WARDROBE FLOW ===
    if (activeCalculator === "wardrobe") {
      if (currentStep === 0) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Select the type of wardrobe</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {wardrobeTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelections({ ...selections, wardrobeType: type.id })}
                  className={`group relative overflow-hidden rounded-xl border-2 transition-all text-left h-64 md:h-80 ${selections.wardrobeType === type.id
                    ? "border-accent ring-1 ring-accent shadow-xl"
                    : "border-border hover:border-accent/50 hover:shadow-lg"
                    }`}
                >
                  <div className="absolute inset-0 bg-black/5 z-10 transition-colors group-hover:bg-black/0" />
                  <img src={type.image} alt={type.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20 text-white">
                    <h4 className="font-bold text-xl mb-1 flex items-center gap-2">
                      <type.icon className="w-5 h-5 text-accent" /> {type.name}
                    </h4>
                    <p className="text-sm text-white/80">{type.description}</p>
                  </div>
                  {selections.wardrobeType === type.id && (
                    <div className="absolute top-4 right-4 bg-accent text-white p-2 rounded-full z-20">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (currentStep === 1) {
        return (
          <div className="animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Enter dimensions</h3>
            <div className="max-w-xl mx-auto space-y-8">
              <div>
                <label className="font-medium mb-3 block">Height of your wardrobe</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {wardrobeHeights.map((h) => (
                    <button
                      key={h}
                      onClick={() => setSelections({ ...selections, wardrobeHeight: h })}
                      className={`p-3 rounded-lg border-2 transition-all ${selections.wardrobeHeight === h
                        ? "border-accent bg-accent/10 font-bold"
                        : "border-border hover:border-accent/50"
                        }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2 bg-amber-50 dark:bg-amber-900/10 p-2 rounded text-amber-700 dark:text-amber-400">
                  Standard sizes set for convenience.
                </p>
              </div>

              <div>
                <label className="font-medium mb-3 block">Width (in ft)</label>
                <Input
                  type="number"
                  placeholder="e.g. 6"
                  value={selections.wardrobeWidth}
                  onChange={(e) => setSelections({ ...selections, wardrobeWidth: e.target.value })}
                  className="text-lg py-6"
                />
              </div>
            </div>
          </div>
        );
      }
      if (currentStep === 2) {
        return renderPackageSelection(true); // Pass true to show wardrobe specific details
      }
      if (currentStep === 3) {
        return renderLeadForm();
      }
    }
  };

  const renderPackageSelection = (isWardrobe = false) => (
    <div className="animate-fade-in">
      <h3 className="font-display text-xl font-semibold text-foreground mb-6">Choose your package</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {packageOptions.map((pkg) => (
          <button
            key={pkg.name}
            onClick={() => setSelections({ ...selections, package: pkg.name })}
            className={`p-5 rounded-lg border-2 transition-all text-left flex flex-col h-full ${selections.package === pkg.name
              ? "border-accent bg-accent/10"
              : "border-border hover:border-accent/50"
              }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-foreground">{pkg.name}</span>
              <span className="text-accent text-sm">{pkg.price}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-3 flex-grow">{pkg.description}</p>

            {isWardrobe && (
              <div className="mt-2 pt-3 border-t border-black/5 dark:border-white/5 text-xs">
                {pkg.name === "Essentials" && "MDF Core + Membrane Finish"}
                {pkg.name === "Premium" && "HDF Core + Acrylic Finish"}
                {pkg.name === "Luxe" && "Plywood Core + PU Finish"}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  const renderLeadForm = () => (
    <div className="animate-fade-in max-w-md mx-auto">
      <h3 className="font-display text-xl font-semibold text-center text-foreground mb-6">Verify to see your quote</h3>
      <div className="space-y-4">
        <Input placeholder="Name" value={leadDetails.name} onChange={(e) => setLeadDetails({ ...leadDetails, name: e.target.value })} />
        <Input placeholder="Email ID" value={leadDetails.email} onChange={(e) => setLeadDetails({ ...leadDetails, email: e.target.value })} />
        <div className="flex gap-2">
          <Input placeholder="Phone number" value={leadDetails.phone} onChange={(e) => setLeadDetails({ ...leadDetails, phone: e.target.value })} disabled={isOtpSent} />
          {!isOtpSent && <Button className="bg-accent text-accent-foreground" onClick={handleSendOtp}>Send OTP</Button>}
        </div>
        {isOtpSent && (
          <div className="pt-4">
            <Input placeholder="Enter OTP (1234)" value={leadDetails.otp} onChange={(e) => setLeadDetails({ ...leadDetails, otp: e.target.value })} className="mb-4" />
            <Button className="w-full btn-cta" onClick={handleVerifyOtp} disabled={leadDetails.otp.length !== 4}>Verify & Get Quote</Button>
          </div>
        )}
      </div>
    </div>
  );

  const renderResult = () => {
    return (
      <div className="animate-fade-in w-full">
        <div className="text-center py-8">
          <div className="w-20 h-20 rounded-full bg-trust/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-trust" />
          </div>
          <h3 className="font-display text-sm uppercase tracking-wide text-muted-foreground mb-2">Your Estimated Quote</h3>
          <div className="text-5xl md:text-6xl font-display font-bold text-gradient mb-6">
            ₹{calculateEstimate().toLocaleString("en-IN")}
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/20 rounded-xl p-8 max-w-2xl mx-auto mb-10 border border-amber-100 dark:border-amber-900/50">
            <h4 className="font-display text-2xl font-bold text-foreground mb-2">Want an accurate quote?</h4>
            <p className="text-muted-foreground mb-6">Book a FREE consultation with our designer to get a detailed quote.</p>
            <Button className="btn-cta text-lg px-8 py-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Get Detailed Quote
            </Button>
          </div>
        </div>

        {/* Why Choose Us - Mini Section */}
        <div className="border-t border-border pt-10 pb-6">
          <h4 className="font-display text-xl font-bold text-center mb-8">Why choose us</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Home className="w-6 h-6 text-accent" />
              </div>
              <span className="text-sm font-medium">45 day move-in guarantee*</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <span className="text-sm font-medium">Flat 10-year warranty**</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <span className="text-sm font-medium">146 quality checks</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-accent" />
              </div>
              <span className="text-sm font-medium">Easy EMI's</span>
            </div>
          </div>
        </div>

        {/* Calculate Another Button */}
        <div className="flex justify-center mt-8">
          <Button variant="outline" className="gap-2" onClick={handleReset}>
            <ArrowLeft className="w-4 h-4" />
            Calculate Another
          </Button>
        </div>
      </div>
    );
  };

  return (
    <section className="section-padding bg-background" id="calculator">
      <div className="container-custom">
        {!activeCalculator && renderSelectionCards()}

        {activeCalculator && (
          <div className="max-w-4xl mx-auto card-elevated p-6 md:p-8 min-h-[500px] flex flex-col justify-center animate-fade-in">
            <div className="mb-6 flex items-center justify-center">
              <h2 className="text-2xl font-bold">{activeCalculator === 'full-home' ? 'Full Home Interiors' : activeCalculator.charAt(0).toUpperCase() + activeCalculator.slice(1)} Cost Calculator</h2>
            </div>

            {/* Progress Bar */}
            {!isComplete && (
              <div className="mb-10 max-w-2xl mx-auto w-full">
                <div className="flex justify-between items-center mb-4 relative">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10"></div>
                  <div className="absolute top-1/2 left-0 h-0.5 bg-accent -z-10 transition-all duration-500" style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}></div>
                  {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center bg-background px-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${index <= currentStep ? "border-accent bg-accent text-accent-foreground" : "border-muted text-muted-foreground bg-background"}`}>
                        {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                      </div>
                      <span className={`text-[10px] uppercase font-bold mt-2 tracking-wider ${index <= currentStep ? "text-accent" : "text-muted-foreground"}`}>{step.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isComplete ? renderResult() : (
              <div className="w-full">
                {renderContent()}

                {/* Navigation */}
                {!(activeCalculator === "kitchen" && currentStep === 3) && !(activeCalculator === "wardrobe" && currentStep === 3) && (
                  <div className="flex justify-between mt-10 pt-6 border-t border-border">
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      className="gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {currentStep === 0 ? "Back to Menu" : "Back"}
                    </Button>
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="btn-cta gap-2"
                    >
                      {activeCalculator === "full-home" && currentStep === 3 ? "Get Quote" : "Next"} <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CostCalculator;
