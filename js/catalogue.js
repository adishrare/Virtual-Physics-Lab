/* The list of experiments. To add one:
   1. add a row here (cls = the class it is designed for),
   2. put its code in js/labs/<id>.js,
   3. add a <script> line for that file in index.html.
   A row with soon:true is listed as "Coming soon" and needs no code. */
window.VL = {
  classes: [6, 7, 8, 9, 10, 11],
  labs: {},
  experiments: [
    { id: 'particles-small', cls: 6, subject: 'Physics', unit: 'Properties of matter', no: 1, title: 'How small are the particles of matter?', text: 'Colour water with two or three purple crystals, then make it weaker again and again.' },
    { id: 'particles-spaces', cls: 6, subject: 'Physics', unit: 'Properties of matter', no: 2, title: 'Is there space between the particles of matter?', text: 'Make salt disappear into water, then zoom in to find where it went.' },
    { id: 'particles-motion', cls: 6, subject: 'Physics', unit: 'Properties of matter', no: 3, title: 'Do the particles of matter move?', soon: true },
    { id: 'particles-attract', cls: 6, subject: 'Physics', unit: 'Properties of matter', no: 4, title: 'Do the particles of matter attract each other?', soon: true }
  ]
};
