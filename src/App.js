import './App.css';
import Tap from './Nav'
function App() {
  return (
    <div className="App">
      <h1 className='main-title'>تغذيه </h1>
<section class="hero-intro" aria-label="مقدمة الموقع">
  <div class="container">
    <h1>تغذية أفضل، حياة أقوى</h1>
    <p class="lead">
      نؤمن أن الطعام مش مجرد سعرات، بل وقود للحياة. هدفنا نعرّفك على أطعمة صحية وعملية، 
      تجمع بين التقاليد العربية واللمسة الحديثة. 
      معانا، كل وجبة بتصير استثمار في صحتك، بخطوات واقعية وسهلة.
    </p>
    <a class="cta"> اكتشف الأطعمة الآن</a>
  </div>
</section>    
  <Tap/>
    </div>
  );
}

export default App;