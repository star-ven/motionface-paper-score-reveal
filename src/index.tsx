import {Composition, registerRoot} from 'remotion';
import {EpisodeFees, PaperScoreReveal} from './PaperScore';

const Root = () => <>
  <Composition id="PaperScoreReveal" component={PaperScoreReveal} width={1920} height={1080} fps={30} durationInFrames={240}/>
  <Composition id="EpisodeFees" component={EpisodeFees} width={1080} height={1920} fps={30} durationInFrames={194}/>
</>;
registerRoot(Root);
