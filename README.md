<h1>Volume Booster Chrome Extension 🚀</h1>
<p>Amplify your audio experience beyond the limits.</p>

<h2>Overview</h2>
<p>This is a simple yet powerful Chrome extension that allows you to boost the volume of any tab up to 600%. It's perfect for when you're watching videos, listening to music, or attending online meetings where the audio is too low.</p>

<h2>Features</h2>
<h3>Up to 600% Volume Boost</h3>
<p>Amplify sound beyond the default 100% limit for crystal-clear audio.</p>
<h3>Per-Tab Control</h3>
<p>The volume boost is applied to a single, active tab, so it won't affect other tabs.</p>
<h3>Simple & Intuitive UI</h3>
<p>A clean pop-up with a slider to easily adjust the volume in seconds.</p>
<h3>Real-time Adjustments</h3>
<p>Changes are applied instantly without needing to reload the page.</p>
<h3>Efficient Audio Handling</h3>
<p>Uses the <code>AudioContext</code> and <code>GainNode</code> for a robust and cleaner audio experience.</p>

<h2>Installation</h2>
<h3>1. Clone the repository</h3>
<pre><code>git clone https://github.com/your-username/your-repo-name.git</code></pre>
<p>(Replace with your actual GitHub repository URL.)</p>
<h3>2. Load the extension in Chrome</h3>
<ul>
    <li>Open Chrome and go to <code>chrome://extensions</code>.</li>
    <li>Turn on the <strong>Developer mode</strong> toggle in the top-right corner.</li>
    <li>Click the <strong>Load unpacked</strong> button and select the cloned directory.</li>
</ul>
<p>The extension should now appear in your list. You can pin it for easy access.</p>

<h2>Usage</h2>
<ol>
    <li>Navigate to any tab with audio or video content (e.g., YouTube, Spotify, a streaming service).</li>
    <li>Click on the Volume Booster extension icon in your toolbar.</li>
    <li>Adjust the volume slider to your desired level.</li>
</ol>

<h2>Project Structure</h2>
<ul>
    <li><code>manifest.json</code>: The manifest file that defines the extension's properties.</li>
    <li><code>popup.html</code>: The HTML for the pop-up window that appears when you click the extension icon.</li>
    <li><code>popup.js</code>: The JavaScript that controls the pop-up's functionality.</li>
    <li><code>content.js</code>: The content script that manipulates audio on web pages.</li>
    <li><code>icons/</code>: The folder containing the extension icons.</li>
</ul>

<h2>Contributing & License</h2>
<h3>Contributing</h3>
<p>Contributions are welcome! If you find a bug or have an idea for a new feature, feel free to open an issue or submit a pull request.</p>
<h3>License</h3>
<p>This project is licensed under the <a href="LICENSE">MIT License</a>.</p>

<footer>
    Made with ❤️ for a better audio experience.
</footer>
