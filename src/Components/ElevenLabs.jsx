import { ElevenLabsClient, play } from '@elevenlabs/elevenlabs-js';

const elevenlabs = new ElevenLabsClient({
    apiKey: "sk_bde079de38c8465ce1d71db12a875ff7e4192a3392cc304c", // Defaults to process.env.ELEVENLABS_API_KEY
});

const audio = await elevenlabs.textToSpeech.convert(
  'NOpBlnGInO9m6vDvFkFC', // voice_id
  {
    text: 'The first move is what sets everything in motion.',
    modelId: 'eleven_multilingual_v2',
    outputFormat: 'mp3_44100_128', // output_format
  }
);

await play(audio);

// sk_bde079de38c8465ce1d71db12a875ff7e4192a3392cc304c

// import { ElevenLabsClient, stream } from '@elevenlabs/elevenlabs-js';
// import { Readable } from 'stream';

// const elevenlabs = new ElevenLabsClient();

// async function main() {
//   const audioStream = await elevenlabs.textToSpeech.stream('JBFqnCBsd6RMkjVDRZzb', {
//     text: 'This is a test',
//     modelId: 'eleven_multilingual_v2',
//   });

//   // option 1: play the streamed audio locally
//   await stream(Readable.from(audioStream));

//   // option 2: process the audio manually
//   for await (const chunk of audioStream) {
//     console.log(chunk);
//   }
// }

// main();
