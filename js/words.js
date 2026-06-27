const WORDS = {
  countries: {
    easy: [
      'Cuba', 'Fiji', 'Chad', 'Peru', 'Iran', 'Iraq', 'Laos', 'Mali',
      'Togo', 'Oman', 'Niue', 'Chile', 'India', 'Italy', 'Japan',
      'Kenya', 'Malta', 'Nepal', 'Spain', 'Sudan', 'Syria', 'Ghana',
      'Korea', 'Latvia', 'Palau', 'Samoa', 'Benin', 'Guam', 'Qatar',
      'Rwanda', 'Tonga', 'Uganda', 'Yemen', 'Zambia'
    ],
    moderate: [
      'Brazil', 'Canada', 'Sweden', 'Norway', 'Poland', 'Turkey',
      'Israel', 'Ireland', 'Denmark', 'Germany', 'Panama', 'Greece',
      'France', 'Belgium', 'Austria', 'Algeria', 'Angola', 'Bhutan',
      'Brunei', 'Burma', 'Cyprus', 'Eritrea', 'Estonia', 'Finland',
      'Gabon', 'Gambia', 'Guinea', 'Haiti', 'Honduras',
      'Hungary', 'Iceland', 'Jamaica', 'Jordan', 'Kuwait', 'Lebanon',
      'Liberia', 'Malawi', 'Monaco', 'Niger', 'Nigeria', 'Paraguay',
      'Romania', 'Senegal', 'Serbia', 'Sicily', 'Somalia', 'Suriname',
      'Swaziland', 'Tahiti', 'Taiwan', 'Tanzania', 'Thailand', 'Tunisia',
      'Ukraine', 'Uruguay', 'Vanuatu', 'Vietnam', 'Zimbabwe'
    ],
    hard: [
      'Albania', 'Armenia', 'Bahrain', 'Bolivia', 'Botswana',
      'Bulgaria', 'Burundi', 'Colombia', 'Croatia', 'Dominica',
      'Ecuador', 'Ethiopia', 'Georgia', 'Jamaica', 'Kazakhstan',
      'Kiribati', 'Lesotho', 'Malaysia', 'Maldives', 'Mauritius',
      'Moldova', 'Mongolia', 'Morocco', 'Myanmar', 'Namibia',
      'Nicaragua', 'Portugal', 'Slovakia', 'Slovenia', 'Sri Lanka',
      'Tajikistan', 'Tanzania', 'Turkmenistan', 'Venezuela', 'Zimbabwe',
      'Argentina', 'Australia', 'Indonesia', 'Swaziland'
    ],
    champion: [
      'Afghanistan', 'Azerbaijan', 'Bangladesh', 'Burkina Faso',
      'Cambodia', 'Cameroon', 'Costa Rica', 'Djibouti', 'East Timor',
      'El Salvador', 'Guatemala', 'Ivory Coast', 'Kyrgyzstan',
      'Lithuania', 'Luxembourg', 'Macedonia', 'Madagascar',
      'Mauritania', 'Mozambique', 'Philippines', 'Saudi Arabia',
      'Seychelles', 'Singapore', 'Switzerland', 'Turkmenistan',
      'Uzbekistan', 'Vatican City', 'Yugoslavia',
      'Central African Republic', 'Czech Republic',
      'Democratic Republic of Congo', 'Dominican Republic',
      'Equatorial Guinea', 'Papua New Guinea',
      'South Africa', 'South Korea', 'North Korea',
      'Trinidad and Tobago', 'United Arab Emirates',
      'United Kingdom', 'United States', 'Bosnia and Herzegovina',
      'Marshall Islands', 'Solomon Islands', 'Antigua and Barbuda',
      'Saint Kitts and Nevis', 'Saint Vincent and the Grenadines',
      'Sao Tome and Principe'
    ]
  },
  animals: {
    easy: [
      'Cat', 'Dog', 'Fox', 'Cow', 'Pig', 'Bear', 'Deer', 'Fish',
      'Bird', 'Frog', 'Seal', 'Duck', 'Bat', 'Owl', 'Ant', 'Bee',
      'Ram', 'Hen', 'Elk', 'Eel', 'Emu', 'Fly', 'Rat', 'Yak',
      'Ape', 'Bug', 'Crab', 'Dove', 'Gnu', 'Hare', 'Koi', 'Lynx',
      'Mole', 'Moth', 'Newt', 'Orca', 'Swan', 'Toad', 'Wasp', 'Wren'
    ],
    moderate: [
      'Horse', 'Tiger', 'Eagle', 'Panda', 'Koala', 'Camel', 'Zebra',
      'Whale', 'Shark', 'Snake', 'Goose', 'Otter', 'Llama', 'Rhino',
      'Hyena', 'Moose', 'Walrus', 'Sloth', 'Sheep', 'Mouse', 'Raven',
      'Crane', 'Finch', 'Heron', 'Lemur', 'Gecko', 'Badger', 'Beaver',
      'Cobra', 'Dingo', 'Eland', 'Fossa', 'Goral', 'Impala', 'Jackal',
      'Jaguar', 'Kudu', 'Loris', 'Okapi', 'Oryx', 'Puma',
      'Quail', 'Robin', 'Sable', 'Tapan', 'Toucan', 'Viper'
    ],
    hard: [
      'Dolphin', 'Penguin', 'Giraffe', 'Cheetah', 'Leopard', 'Monkey',
      'Rabbit', 'Turtle', 'Parrot', 'Lizard', 'Donkey', 'Ferret',
      'Gazelle', 'Gerbil', 'Hamster', 'Iguana', 'Marmot', 'Octopus',
      'Ostrich', 'Peacock', 'Pelican', 'Platypus', 'Raccoon', 'Reindeer',
      'Spider', 'Squirrel', 'Starfish', 'Vulture', 'Wallaby', 'Weasel',
      'Alpaca', 'Baboon', 'Badger', 'Beetle', 'Bison', 'Bobcat',
      'Coyote', 'Cricket', 'Falcon', 'Flamingo', 'Gorilla', 'Hedgehog',
      'Hornet', 'Jellyfish', 'Kangaroo', 'Lobster', 'Macaw', 'Mallard',
      'Mongoose', 'Panther', 'Pony', 'Poodle', 'Possum', 'Puffin',
      'Rattler', 'Seahorse', 'Tarantula', 'Tasmanian', 'Termite',
      'Wolverine', 'Woodchuck'
    ],
    champion: [
      'Alligator', 'Butterfly', 'Chameleon', 'Cockroach', 'Crocodile',
      'Dromedary', 'Grasshopper', 'Guinea Pig', 'Hippopotamus',
      'Hummingbird', 'Kangaroo', 'Ladybird', 'Porcupine', 'Rhinoceros',
      'Salamander', 'Scorpion', 'Woodpecker', 'Centipede', 'Chimpanzee',
      'Cockatoo', 'Dachshund', 'Dragonfly', 'Elephant', 'Goldfish',
      'Orangutan', 'Rattlesnake', 'Silkworm', 'Stingray', 'Swordfish',
      'Tortoise', 'Chihuahua', 'Hedgehog', 'Pangolin', 'Chinchilla',
      'Doberman', 'Dolphin', 'Flamingo', 'Gorilla', 'Kookaburra',
      'Labyrinth', 'Meerkat', 'Mosquito', 'Nightingale', 'Octopus',
      'Opossum', 'Peregrine', 'Rottweiler', 'Sauropod', 'Siberian',
      'Tasmanian Devil', 'Velociraptor', 'Wolverine'
    ]
  }
};
