import elarunImage from '@/assets/elarun.png'
import forgottenRealmsImage from '@/assets/forgotten-realms.png'
import journalBlueImage from '@/assets/journal-blue.png'
import journalGreenImage from '@/assets/journal-green.png'
import journalRedImage from '@/assets/journal-red.png'
import type { Universe } from '@/types/Universe'

export const universes: Universe[] = [
  {
    id: '1',
    title: 'Elar\u00fbn',
    description: 'Homebrew Setting',
    imageSrc: elarunImage,
    campaigns: [
      {
        id: '1',
        universeId: '1',
        title: 'The Shattered Crown',
        description: 'A fragile realm reckons with a broken royal line.',
        imageSrc: journalRedImage,
        sessionCount: 8,
      },
      {
        id: '2',
        universeId: '1',
        title: 'Echoes of Winter',
        description: 'Old vows surface beneath the first impossible snow.',
        imageSrc: journalBlueImage,
        sessionCount: 4,
      },
    ],
  },
  {
    id: '2',
    title: 'Forgotten Realms',
    description: 'Forgotten Realms',
    imageSrc: forgottenRealmsImage,
    campaigns: [
      {
        id: '3',
        universeId: '2',
        title: 'Curse of Strahd',
        description: 'A gothic campaign drawn into the mists of Barovia.',
        imageSrc: journalGreenImage,
        sessionCount: 23,
      },
    ],
  },
]
