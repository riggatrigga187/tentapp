import React, { useState } from 'react';
import { Calculator, Leaf, Calendar, Info } from 'lucide-react';

interface FeedCalculatorProps {
  onScheduleCreated: (schedule: any) => void;
}

export const FeedCalculator: React.FC<FeedCalculatorProps> = ({ onScheduleCreated }) => {
  const [formData, setFormData] = useState({
    plantStage: 'seedling',
    containerSize: 1, // gallons
    plantType: 'indica', // for late flower phase
    strength: 'full' // full or 2/3 strength
  });

  const [results, setResults] = useState<any>(null);

  // Macronutrient Feed Guide (Gaia Green 4-4-4 or 2-8-4)
  const gaiaGreenSchedule = {
    seedling: {
      notes: "NO nutrients are being added to the growing medium. Earth worm castings & cotyledons provide more than enough nutrition for the first 2 weeks of a seed's life. The Trifecta is optional during this phase but not necessary. At this point, consider transplanting into a 1-gallon container."
    },
    earlyVeg: {
      allPurposePerGallon: 3, // tablespoons
      ewcPerGallon: 1 / 16, // cups (1 cup for 1 gallon container)
      notes: "Amend or top dress 3 tablespoons of All Purpose 4-4-4 per gallon of growing medium. Amend or top dress 1 cup of EWC. At this point, consider transplanting into a 5 or 7-gallon container."
    },
    lateVeg: {
      allPurposePerGallon: 3, // tablespoons
      ewcPerGallon: 1 / 16, // cups (1 cup for 1 gallon container)
      notes: "Amend or top dress 3 tablespoons of All Purpose 4-4-4 per gallon of growing medium. Amend or top dress 1 cup of EWC."
    },
    earlyFlower: {
      allPurposePerGallon: 1.5, // tablespoons (50/50 ratio, 3 tbsp total per gallon)
      powerBloomPerGallon: 1.5, // tablespoons
      ewcPerGallon: 1 / 16, // cups
      notes: "Amend or top dress 3 tablespoons using a 50/50 ratio of All Purpose 4-4-4 and Power Bloom 2-8-4 per gallon of growing medium. Amend or top dress 1 cup of EWC."
    },
    midFlower: {
      powerBloomPerGallon: 3, // tablespoons
      ewcPerGallon: 1 / 16, // cups
      notes: "Amend or top dress 3 tablespoons of Power Bloom 2-8-4 per gallon of growing medium. Amend or top dress 1 cup of EWC."
    },
    lateFlower: {
      indicaPowerBloomPerGallon: 1.5, // half strength
      sativaPowerBloomPerGallon: 3, // full strength
      ewcPerGallon: 1 / 16, // cups
      notes: "Determine if you are growing an indica or a sativa. Indica: apply a half strength 'Mid flower phase' top dress. Sativa: apply a full strength 'Mid flower phase' top dress. Then harvest."
    }
  };

  // Micronutrient Feed Guide (Epsom, Gypsum, Azomite aka the Triforce)
  const triforceSchedule = {
    '1': 1, // tablespoon per 1 gallon container
    '5': 2, // tablespoons per 5 gallon container
    '7': 3, // tablespoons per 7 gallon container
  };

  const calculateFeeding = () => {
    const { plantStage, containerSize, plantType, strength } = formData;
    let allPurpose = 0;
    let powerBloom = 0;
    let ewc = 0;
    let notes = '';
    let micronutrients = { epsom: 0, gypsum: 0, azomite: 0, notes: "I start adding the triforce of micronutrients after my first transplant, unless I am seeing strange deficiencies pop up on my young seedlings which is very rare but not impossible and then I’ll start sooner. So pretty much from week 2 until the end of harvest I am adding the triforce every 2 weeks." };
    let generalTips = [
      "ALWAYS wear a particulate mask when applying or mixing any of these products you do not want to inhale this stuff",
      "gloves or some sort of hand protection is recommended",
      "I like to use a smaller container to pre-mix my dry amendments with some of the base soil when it’s time to top dress, this makes much less mess when adding to containers",
      "I like to leave 3-4” of space to the top of my pot when transplanting into the final containers because you will be top dressing and adding more soil mass each time",
      "this guide is a just a guide, you will need to monitor your plants and correct any deficiencies that pop up",
      "earth worm castings are not optional you NEED microbial life for nutrient availability otherwise you will run into issues and it doesn’t matter how much you’ve fed your plant",
      "there are 16 tablespoons in 1 cup",
      "remember to have fun"
    ];
    let micronutrientDetails = [
      {
        name: "Mycorrhizae",
        description: "Generously dust the root ball EVERY time I transplant and I also add a couple scoops into my soil mix any time I amend some soil to be going into a new container. Do not underestimate your rhizosphere and the role it plays in nutrient uptake. Look for high prop/g or propagules per gram."
      },
      {
        name: "Epsom Salts - Magnesium Sulfate",
        description: "MUST BE PLAIN UNSCENTED. LEDs drastically increase the demand for Mg and this helps cover that demand. Overall plant health and nutrient uptake seems to improve when added to the mix."
      },
      {
        name: "Gypsum - Calcium Sulfate",
        description: "Decreases soil salinity and improves soil structure while also providing Calcium and Sulfate. Make sure you use micronized or powdered, not granular forms."
      },
      {
        name: "Azomite or Rock Dust Blend - Micronutrients and Humic Acid",
        description: "Used primarily to supplement micronutrients that may be lacking. Overall plant health and lushness improved once added to the mix. Make sure you use micronized or powdered, not granular forms."
      },
      {
        name: "Earth Worm Castings",
        description: "Worm poop aka black gold. These guys are the work force of your soil, they break down the nutrients and allow the plant to easily uptake them. Think of them like mailmen delivering mail to your house. Without them you wouldn't get mail. Catch my drift?"
      }
    ];

    const adjustForStrength = (amount: number) => {
      return strength === '2/3' ? amount * (2 / 3) : amount;
    };

    // Macronutrient calculation
    if (plantStage === 'seedling') {
      notes = gaiaGreenSchedule.seedling.notes;
    } else if (plantStage === 'earlyVeg') {
      allPurpose = adjustForStrength(gaiaGreenSchedule.earlyVeg.allPurposePerGallon * containerSize);
      ewc = gaiaGreenSchedule.earlyVeg.ewcPerGallon * containerSize * 16; // Convert cups to tablespoons
      notes = gaiaGreenSchedule.earlyVeg.notes;
    } else if (plantStage === 'lateVeg') {
      allPurpose = adjustForStrength(gaiaGreenSchedule.lateVeg.allPurposePerGallon * containerSize);
      ewc = gaiaGreenSchedule.lateVeg.ewcPerGallon * containerSize * 16;
      notes = gaiaGreenSchedule.lateVeg.notes;
    } else if (plantStage === 'earlyFlower') {
      allPurpose = adjustForStrength(gaiaGreenSchedule.earlyFlower.allPurposePerGallon * containerSize);
      powerBloom = adjustForStrength(gaiaGreenSchedule.earlyFlower.powerBloomPerGallon * containerSize);
      ewc = gaiaGreenSchedule.earlyFlower.ewcPerGallon * containerSize * 16;
      notes = gaiaGreenSchedule.earlyFlower.notes;
    } else if (plantStage === 'midFlower') {
      powerBloom = adjustForStrength(gaiaGreenSchedule.midFlower.powerBloomPerGallon * containerSize);
      ewc = gaiaGreenSchedule.midFlower.ewcPerGallon * containerSize * 16;
      notes = gaiaGreenSchedule.midFlower.notes;
    } else if (plantStage === 'lateFlower') {
      if (plantType === 'indica') {
        powerBloom = adjustForStrength(gaiaGreenSchedule.lateFlower.indicaPowerBloomPerGallon * containerSize);
      } else {
        powerBloom = adjustForStrength(gaiaGreenSchedule.lateFlower.sativaPowerBloomPerGallon * containerSize);
      }
      ewc = gaiaGreenSchedule.lateFlower.ewcPerGallon * containerSize * 16;
      notes = gaiaGreenSchedule.lateFlower.notes;
    }

    // Micronutrient calculation (every 2 weeks from week 2 until harvest)
    // For simplicity, we'll assume micronutrients are always applied if not seedling
    // and the container size is valid for triforce schedule.
    if (plantStage !== 'seedling') {
      const triforceAmount = triforceSchedule[containerSize as keyof typeof triforceSchedule] || 0;
      micronutrients.epsom = triforceAmount;
      micronutrients.gypsum = triforceAmount;
      micronutrients.azomite = triforceAmount;
    }

    setResults({
      allPurpose: Math.round(allPurpose * 10) / 10,
      powerBloom: Math.round(powerBloom * 10) / 10,
      ewc: Math.round(ewc * 10) / 10,
      totalNutrients: Math.round((allPurpose + powerBloom) * 10) / 10,
      micronutrients,
      notes,
      generalTips,
      micronutrientDetails,
      stage: plantStage,
      containerSize: containerSize,
      plantType: plantType,
      strength: strength
    });
  };

  const createSchedule = () => {
    if (!results) return;
    
    const scheduleData = {
      id: Date.now().toString(),
      plantId: '', // This should be selected by the user
      // week: results.week, // Removed week from schedule data
      gaiaGreenMix: {
        allPurpose: results.allPurpose,
        powerBloom: results.powerBloom,
        ewc: results.ewc
      },
      supplements: {
        epsom: results.micronutrients.epsom,
        gypsum: results.micronutrients.gypsum,
        azomite: results.micronutrients.azomite
      },
      ph: 6.2, // Default, user can adjust
      ec: 1.2, // Default, user can adjust
      scheduledDate: new Date().toISOString().split('T')[0],
      completed: false,
      notes: results.notes,
      generalTips: results.generalTips,
      micronutrientDetails: results.micronutrientDetails
    };

    onScheduleCreated(scheduleData);
    setResults(null);
    setFormData({ plantStage: 'seedling', containerSize: 1, plantType: 'indica', strength: 'full' });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center space-x-2 mb-6">
        <Calculator className="text-green-400" size={24} />
        <h2 className="text-xl font-bold text-white">Gaia Green Feed Calculator</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plant Stage
            </label>
            <select
              value={formData.plantStage}
              onChange={(e) => setFormData({ ...formData, plantStage: e.target.value as any })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
            >
              <option value="seedling">Seedling (Weeks 1-2)</option>
              <option value="earlyVeg">Early Vegetative (Weeks 2-6)</option>
              <option value="lateVeg">Late Vegetative (Weeks 6-10)</option>
              <option value="earlyFlower">Early Flower (Week 1 before 12/12)</option>
              <option value="midFlower">Mid Flower (Week 3 of flower)</option>
              <option value="lateFlower">Late Flower (Week 7 of flower)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Container Size (gallons)
            </label>
            <select
              value={formData.containerSize}
              onChange={(e) => setFormData({ ...formData, containerSize: parseInt(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
            >
              <option value={1}>1 Gallon</option>
              <option value={5}>5 Gallons</option>
              <option value={7}>7 Gallons</option>
            </select>
          </div>

          {formData.plantStage === 'lateFlower' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Plant Type (for Late Flower)
              </label>
              <select
                value={formData.plantType}
                onChange={(e) => setFormData({ ...formData, plantType: e.target.value as any })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              >
                <option value="indica">Indica</option>
                <option value="sativa">Sativa</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Feeding Strength
            </label>
            <select
              value={formData.strength}
              onChange={(e) => setFormData({ ...formData, strength: e.target.value as any })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
            >
              <option value="full">Full Strength</option>
              <option value="2/3">2/3 Strength</option>
            </select>
          </div>

          <button
            onClick={calculateFeeding}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Calculate Feeding
          </button>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {results ? (
            <>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">
                  {results.stage === 'seedling' ? 'Seedling Phase' : `${results.stage}`}
                </h3>
                
                <div className="space-y-3">
                  {results.allPurpose > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">All Purpose (4-4-4):</span>
                      <span className="text-green-400 font-semibold">{results.allPurpose} tbsp</span>
                    </div>
                  )}
                  
                  {results.powerBloom > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Power Bloom (2-8-4):</span>
                      <span className="text-purple-400 font-semibold">{results.powerBloom} tbsp</span>
                    </div>
                  )}

                  {results.ewc > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Earth Worm Castings:</span>
                      <span className="text-yellow-400 font-semibold">{results.ewc} tbsp</span>
                    </div>
                  )}
                  
                  {results.totalNutrients > 0 && (
                    <div className="border-t border-gray-600 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">Total Gaia Green:</span>
                        <span className="text-yellow-400 font-bold">{results.totalNutrients} tbsp</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {results.micronutrients.epsom > 0 && (
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="text-white font-medium mb-2">Micronutrients (Triforce):</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Epsom Salts:</span>
                      <span className="text-blue-400 font-semibold">{results.micronutrients.epsom} tbsp</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Gypsum:</span>
                      <span className="text-blue-400 font-semibold">{results.micronutrients.gypsum} tbsp</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Azomite:</span>
                      <span className="text-blue-400 font-semibold">{results.micronutrients.azomite} tbsp</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs mt-3">{results.micronutrients.notes}</p>
                </div>
              )}

              <div className="bg-gray-700 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Phase Notes:</h4>
                <p className="text-gray-300 text-sm">{results.notes}</p>
              </div>

              <details className="bg-gray-700 rounded-lg p-4 cursor-pointer">
                <summary className="text-white font-medium flex items-center space-x-2">
                  <Info size={16} className="text-blue-400" />
                  <span>Micronutrient Details</span>
                </summary>
                <div className="mt-3 space-y-4">
                  {results.micronutrientDetails.map((detail: any, index: number) => (
                    <div key={index}>
                      <h5 className="text-gray-200 font-semibold text-sm">{detail.name}</h5>
                      <p className="text-gray-400 text-xs">{detail.description}</p>
                    </div>
                  ))}
                </div>
              </details>

              <details className="bg-gray-700 rounded-lg p-4 cursor-pointer">
                <summary className="text-white font-medium flex items-center space-x-2">
                  <Info size={16} className="text-yellow-400" />
                  <span>General Tips & Tricks</span>
                </summary>
                <ul className="text-gray-300 text-sm space-y-1 mt-3 list-disc list-inside">
                  {results.generalTips.map((tip: string, index: number) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </details>

              <button
                onClick={createSchedule}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Calendar size={16} />
                <span>Add to Schedule</span>
              </button>
            </>
          ) : (
            <div className="bg-gray-700 rounded-lg p-8 text-center">
              <Leaf className="text-gray-500 mx-auto mb-4" size={48} />
              <p className="text-gray-400">Enter plant details and click calculate to see feeding recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
