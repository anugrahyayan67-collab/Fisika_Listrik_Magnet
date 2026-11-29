import type React from 'react';
import {Hook} from './Hook';
import {Title} from './Title';
import {Roadmap} from './Roadmap';
import {Charge} from './Charge';
import {Quantize} from './Quantize';
import {Conductor} from './Conductor';
import {Coulomb} from './Coulomb';
import {Superpose} from './Superpose';
import {Ionforce} from './Ionforce';
import {Field} from './Field';
import {Fieldlines} from './Fieldlines';
import {Dipole} from './Dipole';
import {Motion} from './Motion';
import {Flux} from './Flux';
import {Gauss} from './Gauss';
import {ConductorE} from './ConductorE';
import {Spread} from './Spread';
import {Potenergy} from './Potenergy';
import {Potential} from './Potential';
import {EV} from './EV';
import {Gradient} from './Gradient';
import {Capacitor} from './Capacitor';
import {Capenergy} from './Capenergy';
import {Dielectric} from './Dielectric';
import {Solvent} from './Solvent';
import {Polar} from './Polar';
import {Lattice} from './Lattice';
import {Intermol} from './Intermol';
import {Debye} from './Debye';
import {Activity} from './Activity';
import {Current} from './Current';
import {Drift} from './Drift';
import {Ohm} from './Ohm';
import {Resistivity} from './Resistivity';
import {MicroR} from './MicroR';
import {Power} from './Power';
import {Body} from './Body';
import {Emf} from './Emf';
import {Series} from './Series';
import {Kirchhoff} from './Kirchhoff';
import {Meters} from './Meters';
import {Rc} from './Rc';
import {Conductivity} from './Conductivity';
import {Electrolysis} from './Electrolysis';
import {Galvanic} from './Galvanic';
import {Semicond} from './Semicond';
import {Cell} from './Cell';
import {Recap} from './Recap';
import {Outro} from './Outro';


// Pemetaan id adegan di naskah → komponen visual (ditulis scripts/gen-index.py; Stub = belum dibuat).
export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  title: Title,
  roadmap: Roadmap,
  charge: Charge,
  quantize: Quantize,
  conductor: Conductor,
  coulomb: Coulomb,
  superpose: Superpose,
  ionforce: Ionforce,
  field: Field,
  fieldlines: Fieldlines,
  dipole: Dipole,
  motion: Motion,
  flux: Flux,
  gauss: Gauss,
  conductorE: ConductorE,
  spread: Spread,
  potenergy: Potenergy,
  potential: Potential,
  ev: EV,
  gradient: Gradient,
  capacitor: Capacitor,
  capenergy: Capenergy,
  dielectric: Dielectric,
  solvent: Solvent,
  polar: Polar,
  lattice: Lattice,
  intermol: Intermol,
  debye: Debye,
  activity: Activity,
  current: Current,
  drift: Drift,
  ohm: Ohm,
  resistivity: Resistivity,
  microR: MicroR,
  power: Power,
  body: Body,
  emf: Emf,
  series: Series,
  kirchhoff: Kirchhoff,
  meters: Meters,
  rc: Rc,
  conductivity: Conductivity,
  electrolysis: Electrolysis,
  galvanic: Galvanic,
  semicond: Semicond,
  cell: Cell,
  recap: Recap,
  outro: Outro,
};
