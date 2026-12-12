/* method: how we work — the five engagement stages (Discover, Shape, Build,
   Launch, Improve) beside a ring the scroll draws round; each station sits at
   its 72-degree position so the runner passes it exactly when its stage lights
   (animation: scene:method) */

import { useSiteContent } from '../site-content.jsx';

export default function Method() {
  const { content } = useSiteContent();

  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="method__head">
        <h2 className="m-text-3" id="method-title" data-8b-motion="rise">How we work<span className="m-dot" aria-hidden="true"></span></h2>
        <p className="m-text-5 method__lead" data-8b-motion="ink" data-8b-split="words">Every engagement runs the same five stages: Discover, Shape, Build, Launch, Improve. Each has a decision gate and something concrete at the end of it — no process theatre.</p>
      </div>
      <div className="method__body">
        <div className="method__ring" aria-hidden="true" data-8b-items=":scope > .method__station" data-8b-fixed="5">
          <svg className="method__svg" viewBox="0 0 400 400"><circle className="method__track" cx="200" cy="200" r="170" /><circle className="method__arc" cx="200" cy="200" r="170" pathLength="1" strokeDasharray="1 1" strokeDashoffset="0" /></svg>
          <span className="method__station" style={{ '--x': '0', '--y': '-1' }}></span>
          <span className="method__station" style={{ '--x': '0.9511', '--y': '-0.309' }}></span>
          <span className="method__station" style={{ '--x': '0.5878', '--y': '0.809' }}></span>
          <span className="method__station" style={{ '--x': '-0.5878', '--y': '0.809' }}></span>
          <span className="method__station" style={{ '--x': '-0.9511', '--y': '-0.309' }}></span>
          <span className="method__arm"><span className="method__runner"></span></span>
          <span className="method__mark"><img src="/assets/verendal-v-color.svg" width="240" height="167" alt="" /></span>
        </div>
        <ol className="method__steps" data-8b-items=":scope > .step" data-8b-fixed="5">
          {content.steps.map((item, index) => (
            <li className="step" key={index}><h3 className="m-text-4">{item.title}</h3><p className="m-text-5 step__text">{item.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
