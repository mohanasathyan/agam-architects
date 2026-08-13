import {
  ClipboardList,
  Handshake,
  HardHat,
  KeyRound,
  MessageSquareQuote,
  PanelsTopLeft,
  type LucideIcon,
} from 'lucide-react';

/**
 * ============================================================================
 * HOW WE WORK — SIX-STEP PROCESS
 * ============================================================================
 * A published process is a conversion tool. Interior design is a high-trust,
 * high-ticket purchase where the buyer's core anxiety is "what actually
 * happens after I pay?". Answering that in six concrete, dated steps removes
 * more friction than any amount of adjectives.
 *
 * Each step therefore names: what happens, what the client receives, and how
 * long it takes.
 * ============================================================================
 */

export interface ProcessStep {
  /** Two-digit numeral rendered as the editorial marker. */
  number: string;
  title: string;
  /** What actually happens in this stage. */
  description: string;
  /** The tangible artefact the client walks away with. */
  deliverable: string;
  /** Typical stage duration. Placeholder token by default. */
  duration: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Discovery',
    description:
      'We meet at your site or our office to understand how you intend to use the building, what is not working today, and what you want the finished result to feel like. We measure the site and photograph existing conditions.',
    deliverable: 'A written design brief and a measured site survey',
    duration: '{{STAGE_1_DURATION}}',
    icon: MessageSquareQuote,
  },
  {
    number: '02',
    title: 'Concept & Space Planning',
    description:
      'We test two or three layouts against your routines, daylight and storage inventory, and set the material direction. This is where the expensive decisions are made — on paper, where they are cheap to change.',
    deliverable: 'Layout options, mood board and material direction',
    duration: '{{STAGE_2_DURATION}}',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Design & Approval',
    /*
     * The template promised "photorealistic 3D of every room". Nothing this
     * practice publishes mentions 3D visualisation, and its reviews praise
     * something else entirely — that the plan is EXPLAINED, aspect by aspect.
     * So the stage now describes what is actually attested to.
     */
    description:
      'The design is presented and talked through with you — the plan, the elevation, and the reasoning behind each decision. We revise until it is right, then freeze the drawings.',
    deliverable: 'Approved plans, elevation and working drawings',
    duration: '{{STAGE_3_DURATION}}',
    icon: PanelsTopLeft,
  },
  {
    number: '04',
    title: 'Detailed Quote & Agreement',
    description:
      'You receive an itemised quotation naming every material, brand, finish and hardware component, alongside a dated stage-wise schedule. Scope, cost and timeline are agreed in writing before work starts.',
    deliverable: 'Itemised quotation, project schedule and signed agreement',
    duration: '{{STAGE_4_DURATION}}',
    icon: Handshake,
  },
  {
    number: '05',
    title: 'Execution & Site Management',
    /* "Weekly progress updates with photographs" was a service-level promise
       the practice has not published. The supervision itself is what it does
       state, so that is what the stage now describes. */
    description:
      'Civil, electrical, plumbing, carpentry and finishing work is coordinated on site under the practice’s own supervision, with quality checked at each stage. You are kept informed as the work moves, and can reach the architect at any point.',
    deliverable: 'Stage-wise quality sign-offs and a direct line to the architect',
    duration: '{{STAGE_5_DURATION}}',
    icon: HardHat,
  },
  {
    number: '06',
    title: 'Styling, Snagging & Handover',
    description:
      'We resolve every snag, clean the space, add the final layer of finishing, and walk you through the completed building before handing over the keys.',
    deliverable: 'A snag-free handover and a full walkthrough',
    duration: '{{STAGE_6_DURATION}}',
    icon: KeyRound,
  },
];
