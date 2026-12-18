/**
 * Top-of-page pictures for pages that had none (problems, brands, areas, error codes, hubs and a
 * few info pages). They are AI-generated with Higgsfield (December 2026), so the alt text describes
 * the scene only and never claims a picture shows a real ProServ technician, customer or job.
 * Machines carry no brand logos. Files: public/images/<name>.webp, 960x640.
 * Swap any of them for a real photo of the same name and size whenever you have one.
 */
export interface HeroImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const img = (name: string, alt: string): HeroImage => ({ src: `/images/${name}.webp`, alt, width: 960, height: 640 });

const byPath: Record<string, HeroImage> = {
  // Problem guides
  '/problems/': img('problems-hub', "An open toolbox with screwdrivers, pliers and a multimeter on a laundry floor beside a front loader washing machine"),
  '/problems/washing-machine-not-draining/': img('problem-not-draining', 'A technician opening the drain filter at the bottom of a front loader washing machine, with a tray catching the water'),
  '/problems/washing-machine-not-spinning/': img('problem-not-spinning', 'A technician turning the drum of a front loader washing machine by hand to check that it moves freely'),
  '/problems/washing-machine-leaking/': img('problem-leaking', 'A technician with a torch checking the hoses behind a washing machine, with water on the tiled floor'),
  '/problems/washing-machine-wont-turn-on/': img('problem-wont-turn-on', "A technician testing a washing machine's plug with a multimeter"),
  '/problems/washing-machine-door-wont-open/': img('problem-door-wont-open', 'A technician checking the door handle and latch of a front loader washing machine full of clothes'),
  '/problems/washing-machine-noisy-when-spinning/': img('problem-noisy-spinning', 'A technician shining a torch at the drive belt and drum pulley of a washing machine with its back panel off'),
  '/problems/washing-machine-showing-error-code/': img('problem-error-code', "A technician holding a tablet and pointing at a washing machine's lit control panel"),
  '/problems/washing-machine-not-filling-with-water/': img('problem-not-filling', 'A technician holding the inlet hose and its small mesh filter beside a wall tap'),
  '/problems/washing-machine-not-heating/': img('problem-not-heating', 'A technician testing the heating element at the bottom of a front loader washing machine with its back panel removed, using a multimeter'),
  '/problems/washing-machine-stops-mid-cycle/': img('problem-stops-mid-cycle', 'A technician crouching beside a front loader washing machine that has stopped partway through a wash, with soapy water and clothes behind the glass'),
  '/problems/washing-machine-not-taking-fabric-softener/': img('problem-not-taking-softener', 'Hands pulling the detergent drawer out of a front loader washing machine, with caked powder in one compartment and leftover fabric softener in another'),
  '/problems/washing-machine-keeps-filling-with-water/': img('problem-keeps-filling', 'A technician shining a torch into a top loader washing machine filled with water almost to the rim, while the homeowner watches from the doorway'),
  // Brand pages
  '/brands/': img('brands-hub', 'A top loader, a front loader and a washer dryer side by side in a bright laundry room'),
  '/brands/defy-washing-machine-repairs/': img('brand-defy', 'A technician lifting the lid of a white top loader washing machine in a family laundry'),
  '/brands/lg-washing-machine-repairs/': img('brand-lg', 'A technician opening the drain filter of a graphite-grey front loader washing machine, with tools laid out on a cloth'),
  '/brands/samsung-washing-machine-repairs/': img('brand-samsung', 'A technician checking the rubber door seal of a front loader washing machine in a kitchen'),
  '/brands/bosch-washing-machine-repairs/': img('brand-bosch', 'A technician checking the detergent drawer of a front loader washing machine built in under a kitchen counter'),
  '/brands/whirlpool-washing-machine-repairs/': img('brand-whirlpool', 'A technician checking the agitator inside a large top loader washing machine'),
  '/brands/hisense-washing-machine-repairs/': img('brand-hisense', 'A technician testing a silver front loader washing machine with a multimeter'),
  '/brands/aeg-washing-machine-repairs/': img('brand-aeg', 'A technician removing the bottom cover panel of a front loader washing machine'),
  '/brands/siemens-washing-machine-repairs/': img('brand-siemens', 'A technician checking the water hoses of a front loader washing machine fitted into a grey kitchen'),
  '/brands/miele-washing-machine-repairs/': img('brand-miele', 'A technician in gloves inspecting the drum of a white front loader washing machine on a raised plinth'),
  '/brands/smeg-washing-machine-repairs/': img('brand-smeg', 'A technician tightening a hose fitting behind a front loader washing machine in a kitchen with marble counters'),
  '/brands/speed-queen-washing-machine-repairs/': img('brand-speed-queen', 'A technician removing the front panel of a heavy-duty top loader washing machine'),
  // Areas
  '/areas/': img('areas-hub', 'A technician lifting a toolbox out of a plain white van on a leafy suburban street'),
  '/areas/washing-machine-repairs-johannesburg/': img('area-johannesburg', 'A technician carrying a toolbox up the path to a face-brick house, with the Johannesburg skyline in the distance'),
  '/areas/washing-machine-repairs-pretoria/': img('area-pretoria', 'A technician carrying a toolbox along a street lined with flowering jacaranda trees'),
  '/areas/washing-machine-repairs-sandton/': img('area-sandton', 'A technician working on a front loader washing machine in an apartment with a city skyline outside the window'),
  '/areas/washing-machine-repairs-centurion/': img('area-centurion', 'A technician carrying a toolbox along a path between townhouses in a residential complex'),
  '/areas/washing-machine-repairs-midrand/': img('area-midrand', 'A technician repairing a front loader washing machine in an open-plan estate home'),
  '/areas/washing-machine-repairs-east-rand/': img('area-east-rand', 'A technician working on a top loader washing machine in a covered outdoor laundry behind a face-brick house'),
  '/areas/washing-machine-repairs-randburg/': img('area-randburg', 'A technician carrying a toolbox through the gate of a townhouse complex on a leafy suburban street'),
  '/areas/washing-machine-repairs-roodepoort/': img('area-roodepoort', 'A technician working on a front loader washing machine in a scullery, with a rocky, grassy ridge visible through the window'),
  '/areas/washing-machine-repairs-pretoria-north/': img('area-pretoria-north', 'A technician lifting a toolbox out of a white van outside a single-storey face-brick family home with a lawn and a carport'),
  // Error code guides
  '/error-codes/': img('ec-hub', 'A technician turning the programme dial of a washing machine beside a second machine'),
  '/error-codes/lg-washing-machine-error-codes/': img('ec-lg', "A technician holding a phone while turning a front loader washing machine's programme dial"),
  '/error-codes/samsung-washing-machine-error-codes/': img('ec-samsung', 'A technician turning the programme dial of a front loader washing machine, its indicator lights on'),
  '/error-codes/bosch-washing-machine-error-codes/': img('ec-bosch', 'A technician reading a service manual beside a white front loader washing machine'),
  '/error-codes/defy-washing-machine-error-codes/': img('ec-defy', 'A technician with a clipboard pressing the control panel of a top loader washing machine'),
  // Other pages
  '/services/': img('services-hub', 'A technician explaining a repair to a homeowner beside an open front loader washing machine'),
  '/faq/': img('faq', 'A woman on a phone call in her laundry, crouching beside a front loader washing machine'),
  '/washing-machine-repair-cost/': img('cost', 'A technician writing on a clipboard beside a washing machine with its top panel removed'),
  '/repair-or-replace/': img('repair-or-replace', 'A technician standing between an old worn washing machine and a new one'),
  '/contact/': img('contact', 'A woman sending a message on her phone at the kitchen table while a technician works on a washing machine behind her'),
  '/privacy-policy/': img('privacy', 'A tidy desk with a closed laptop, a cup of coffee and a phone, with a washing machine in the laundry beyond'),
  '/404/': img('laundry-calm', 'A smiling technician kneeling beside a front loader washing machine and a basket of folded towels'),
};

/** The hero picture for a page path (with trailing slash). Throws if one is missing, so a typo fails the build. */
export function heroImage(path: string): HeroImage {
  const found = byPath[path];
  if (!found) throw new Error(`No hero image for ${path} in src/data/heroImages.ts`);
  return found;
}
