import express from "express";
import axios from "axios";
import carModel from "../models/carModel.js";

const chatRouter = express.Router();

// Local response engine for when Langflow is offline or unconfigured
const handleLocalFallback = async (message) => {
    const query = message.toLowerCase();
    const cars = await carModel.find({ isApproved: true });
    
    // Help helper to get a few car examples
    const getCarExamples = (carList, count = 2) => {
        return carList.slice(0, count).map(c => `${c.brand} ${c.model}`).join(" and ");
    };

    // 1. Social Greetings & Identity
    if (query.match(/^(hello|hi|hey|greetings)/)) {
        return "Hello! I'm your Idle Wheels Concierge. I can help you find luxury vehicles like our " + getCarExamples(cars) + ", explain our verification process, or check availability in your city. How can I assist you today?";
    }
    if (query.includes("who are you") || query.includes("what is your name")) {
        return "I am the Idle Wheels Assistant, a premium AI designed to help you navigate our fleet of elite vehicles—like the " + getCarExamples(cars) + "—and manage your bookings effortlessly.";
    }

    // 2. Advanced Location Detection (Active vs. Unavailable)
    const activeLocations = [...new Set(cars.map(c => c.location.toLowerCase()))];
    const knownCities = ["vishakhapatnam", "vizag", "hyderabad", "chennai", "kolkata", "pune", "ahmedabad", "jaipur", "lucknow", "chandigarh"];
    
    // Check if user named an active city
    const requestedLocation = activeLocations.find(loc => query.includes(loc));
    if (requestedLocation) {
        const filteredCars = cars.filter(c => c.location.toLowerCase() === requestedLocation);
        return `We currently serve ${requestedLocation} with ${filteredCars.length} premium vehicles, including the ${getCarExamples(filteredCars)}. Prices start at ₹${Math.min(...filteredCars.map(c => c.pricePerDay))}/day. Shall I show you the full list?`;
    }

    // Check if user named a city we KNOW we don't serve yet
    const unavailableCity = knownCities.find(city => query.includes(city));
    if (unavailableCity) {
        return `I see you're looking for a vehicle in ${unavailableCity.charAt(0).toUpperCase() + unavailableCity.slice(1)}. Unfortunately, our luxury fleet hasn't expanded to that city just yet, but we are growing fast! Currently, you can experience our elite collection (like the ${getCarExamples(cars)}) in ${activeLocations.map(l => l.charAt(0).toUpperCase() + l.slice(1)).join(", ")}.`;
    }

    // 3. Aesthetic & Feature Search (Color, Sunroof, etc.)
    const colors = ["red", "black", "white", "blue", "grey", "silver", "gold"];
    const requestedColor = colors.find(color => query.includes(color));
    const features = ["sunroof", "panoramic", "convertible", "leather", "automatic", "ventilated", "luxury", "sport", "fast"];
    const requestedFeature = features.find(feat => query.includes(feat));

    if (requestedColor || requestedFeature) {
        const filtered = cars.filter(c => 
            (requestedColor && (c.description.toLowerCase().includes(requestedColor) || c.features.some(f => f.toLowerCase().includes(requestedColor)))) ||
            (requestedFeature && (c.description.toLowerCase().includes(requestedFeature) || c.features.some(f => f.toLowerCase().includes(requestedFeature))))
        );

        if (filtered.length > 0) {
            const criteria = [requestedColor, requestedFeature].filter(Boolean).join(" ");
            return `Excellent choice. We have ${filtered.length} vehicles matching your ${criteria} preference, most notably the ${getCarExamples(filtered)}. These models represent the pinnacle of our aesthetic collection.`;
        }
    }

    // 4. Brand & Specific Model Queries
    const brands = [...new Set(cars.map(c => c.brand.toLowerCase()))];
    const requestedBrand = brands.find(b => query.includes(b));
    if (requestedBrand) {
        const filteredCars = cars.filter(c => c.brand.toLowerCase() === requestedBrand);
        const models = [...new Set(filteredCars.map(c => c.model))];
        return `Our ${requestedBrand.toUpperCase()} collection is world-class. We currently have the ${models.join(" and ")} available across our serviced cities. These vehicles are maintained to 5-star standards.`;
    }

    // 5. Use-case Comparisons & Recommendations
    if (query.includes("wedding") || query.includes("marriage") || query.includes("special occasion")) {
        return "For weddings and high-profile events, we highly recommend our Rolls-Royce or Mercedes-Benz S-Class models. They offer the ultimate statement in luxury and elegance. Shall I show you our most prestigious options?";
    }
    if (query.includes("family") || query.includes("trip") || query.includes("vacation") || query.includes("group")) {
        const suvs = cars.filter(c => c.seatingCapacity >= 6);
        return suvs.length > 0 
            ? `For a family adventure, our luxury SUVs like the ${getCarExamples(suvs)} are perfect. They offer ample space (6+ seats) and top-tier safety for long journeys.`
            : "For family trips, I recommend our premium SUVs like the " + getCarExamples(cars) + " for maximum comfort and safety.";
    }

    // 6. Safety, Trust & Platform FAQ
    if (query.includes("safe") || query.includes("safety") || query.includes("secure") || query.includes("trust")) {
        return "Your safety is our priority. Every Idle Wheels vehicle (like the " + getCarExamples(cars) + ") undergoes a 200-point inspection. We use encrypted payments and 24/7 premium roadside assistance for your absolute peace of mind.";
    }
    if (query.includes("contact") || query.includes("support") || query.includes("help") || query.includes("email")) {
        return "You can reach our Premium Concierge team 24/7 at support@idlewheels.com or via the 'Contact' page on our website. We're here to ensure your journey is flawless.";
    }
    if (query.includes("about") || query.includes("website") || query.includes("company") || query.includes("how old")) {
        return "Idle Wheels is a next-generation luxury car sharing platform founded in 2024. Our mission is to democratize access to the world's finest machines while providing owners with a secure way to monetize their fleets.";
    }

    // 7. Process & Policies
    if (query.includes("book") || query.includes("reserve") || query.includes("how to") || query.includes("how it works")) {
        return "The process is effortless: 1. Browse the Fleet, 2. Select Dates, 3. Complete our Instant Verification (Aadhaar/DL), 4. Confirm. We even offer doorstep delivery for models like the " + getCarExamples(cars) + ".";
    }
    if (query.includes("verify") || query.includes("verification") || query.includes("document") || query.includes("aadhaar") || query.includes("license")) {
        return "To maintain our elite community standards, we require a one-time identity verification (Aadhaar + DL). Our secure AI system usually approves documents within minutes so you can start driving immediately.";
    }

    // 8. General Availability & Price
    if (query.includes("available") || query.includes("list") || query.includes("cars") || query.includes("everything")) {
        return `Our curated fleet currently features ${cars.length} elite vehicles, such as the ${getCarExamples(cars)} and many more. We specialize in everything from nimble sports cars to majestic luxury SUVs. What's your destination?`;
    }
    if (query.includes("price") || query.includes("cost") || query.includes("rate") || query.includes("cheap") || query.includes("expensive")) {
        const minPrice = Math.min(...cars.map(c => c.pricePerDay));
        return `Our rates reflect the premium nature of our fleet, starting from ₹${minPrice}/day for models like the ${getCarExamples(cars)}. We offer competitive long-term rental rates as well.`;
    }

    // 10. Appreciation
    if (query.includes("thank") || query.includes("thanks") || query.includes("awesome") || query.includes("cool")) {
        return "It's my absolute pleasure! I'm dedicated to making your Idle Wheels journey truly exceptional. Is there anything else about our machines I can help you with?";
    }

    // Default intelligence
    return "I'm your Idle Wheels Assistant. I can suggest the best car for a wedding, explain our verification process, check availability in " + activeLocations.join(" or ") + ", or help you list your own fleet. Try asking: 'Need car in Vishakhapatnam' or 'Show me a red car'.";
};

// This endpoint connects your Idle Wheels frontend to Langflow with a robust database fallback
chatRouter.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const FLOW_ID = process.env.LANGFLOW_FLOW_ID;
    
    // Only try Langflow if we have a Flow ID
    if (FLOW_ID && FLOW_ID !== "YOUR_FLOW_ID") {
        const LANGFLOW_URL = `http://localhost:7860/api/v1/run/${FLOW_ID}`;
        const response = await axios.post(
          LANGFLOW_URL,
          { input_value: message, output_type: "chat", input_type: "chat" },
          { headers: { "Content-Type": "application/json" }, timeout: 3000 } // Add timeout to fail fast
        );

        const replyText = response.data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text;
        if (replyText) {
            return res.json({ success: true, reply: replyText });
        }
    }

    // If Langflow reaches here (error, timeout, or no ID), use the Local Brain
    const fallbackReply = await handleLocalFallback(message);
    res.json({ success: true, reply: fallbackReply });

  } catch (err) {
    // Graceful fallback on network errors
    const fallbackReply = await handleLocalFallback(message);
    res.json({ success: true, reply: fallbackReply });
  }
});

export default chatRouter;
