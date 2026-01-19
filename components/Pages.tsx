
import React from 'react';
import { Icon } from './Icon';

const PageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="pt-32 pb-20 px-6 bg-gray-950 min-h-screen text-gray-300">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 border-b border-gray-800 pb-6">{title}</h1>
      <div className="prose prose-invert prose-brand max-w-none space-y-6 text-lg leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

export const PrivacyPolicy: React.FC = () => (
  <PageLayout title="Privacy Policy">
    <p className="text-sm text-gray-500">Effective Date: October 26, 2023</p>
    
    <h3>1. Introduction</h3>
    <p>Welcome to <strong>Remini</strong>. We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our AI photo enhancement services.</p>
    
    <h3>2. Information We Collect</h3>
    <p>We believe in data minimization. As such, we collect very limited information:</p>
    <ul className="list-disc pl-6 space-y-2">
      <li><strong>Usage Data:</strong> We may collect anonymous information about how you access and use the Service, such as your browser type, device type, and pages visited. This helps us improve website performance.</li>
      <li><strong>Uploaded Images:</strong> Images you upload are processed securely in real-time. <strong>We do not permanently store your photos.</strong> Once the enhancement process is complete and the session ends, the images are automatically deleted from our processing servers.</li>
    </ul>

    <h3>3. How We Use Your Information</h3>
    <p>We use the information we collect solely to:</p>
    <ul className="list-disc pl-6 space-y-2">
      <li>Provide and maintain our Service.</li>
      <li>Process your images using our advanced AI engine.</li>
      <li>Detect, prevent, and address technical issues.</li>
    </ul>

    <h3>4. Third-Party Services</h3>
    <p>We utilize trusted third-party service providers to help us operate our Service:</p>
    <ul className="list-disc pl-6 space-y-2">
      <li><strong>Secure Cloud AI Providers:</strong> For AI image processing. Our providers adhere to strict data privacy standards.</li>
      <li><strong>Hosting Providers:</strong> To serve the website content securely.</li>
    </ul>

    <h3>5. Cookies and Tracking</h3>
    <p>We use essential cookies to ensure the basic functionality of the website. We do not use invasive tracking cookies for advertising purposes.</p>

    <h3>6. Your Data Rights</h3>
    <p>Since we do not store personal accounts or permanently save your images, you do not need to request data deletion—your data is deleted automatically after processing. However, if you have questions, you may contact us.</p>
    
    <h3>7. Security</h3>
    <p>We implement industry-standard security measures to protect your data during transmission (SSL/TLS encryption). However, no method of transmission over the Internet is 100% secure.</p>

    <h3>8. Contact Us</h3>
    <p>If you have any questions about this Privacy Policy, please contact us at privacy@remini.ai.</p>
  </PageLayout>
);

export const TermsOfService: React.FC = () => (
  <PageLayout title="Terms of Service">
    <p className="text-sm text-gray-500">Last Updated: October 26, 2023</p>

    <h3>1. Acceptance of Terms</h3>
    <p>By accessing or using the <strong>Remini</strong> website and services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.</p>

    <h3>2. Description of Service</h3>
    <p>Remini provides an online AI-powered tool that allows users to enhance, unblur, and upscale photographs ("the Service"). The Service is provided "as is" and is subject to change or termination without notice.</p>

    <h3>3. User Conduct & License</h3>
    <p>We grant you a limited, non-exclusive, non-transferable license to use the Service for personal and non-commercial purposes.</p>
    <p>You agree NOT to:</p>
    <ul className="list-disc pl-6 space-y-2">
        <li>Use the Service for any illegal or unauthorized purpose.</li>
        <li>Upload images that violate any third-party rights or contain illegal content.</li>
        <li>Attempt to reverse engineer the AI models or Service infrastructure.</li>
        <li>Use automated bots to access the Service without permission.</li>
    </ul>

    <h3>4. Intellectual Property</h3>
    <p>You retain all rights to the images you upload. We do not claim ownership of your content. However, you grant us a temporary license to process your images solely for the purpose of providing the enhancement service.</p>

    <h3>5. Limitation of Liability</h3>
    <p>In no event shall Remini, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>

    <h3>6. Changes</h3>
    <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>
  </PageLayout>
);

export const Disclaimer: React.FC = () => (
  <PageLayout title="Disclaimer">
    <h3>1. General Information</h3>
    <p>The information provided by Remini ("we," "us," or "our") on our website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>

    <h3>2. AI Processing Disclaimer</h3>
    <p>Our Service uses Artificial Intelligence (AI) to enhance images. AI involves "generative" processes, meaning the system may reconstruct details based on statistical probabilities. While we strive for realism:</p>
    <ul className="list-disc pl-6 space-y-2">
      <li>Results may vary depending on the quality of the input image.</li>
      <li>The AI may occasionally produce artifacts or inaccuracies (hallucinations).</li>
      <li>We do not guarantee that the enhanced image will be a perfect representation of the original subject in reality.</li>
    </ul>

    <h3>3. External Links Disclaimer</h3>
    <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>
  </PageLayout>
);

export const CookiePolicy: React.FC = () => (
  <PageLayout title="Cookie Policy">
    <h3>1. What Are Cookies?</h3>
    <p>Cookies are small text files that are placed on your computer or mobile device by websites that you visit. They are widely used in order to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>

    <h3>2. How We Use Cookies</h3>
    <p>We use cookies for the following purposes:</p>
    <ul className="list-disc pl-6 space-y-2">
      <li><strong>Essential Cookies:</strong> These are necessary for the website to function (e.g., maintaining your session while you edit a photo).</li>
      <li><strong>Preferences:</strong> To remember your settings, such as language preferences or enhancement mode selections.</li>
      <li><strong>Analytics:</strong> To understand how visitors interact with our website, helping us improve the user experience (e.g., identifying which enhancement modes are most popular).</li>
    </ul>

    <h3>3. Managing Cookies</h3>
    <p>Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set, visit www.aboutcookies.org or www.allaboutcookies.org.</p>
  </PageLayout>
);

export const AboutUs: React.FC = () => (
  <PageLayout title="About Us">
    <h3>Our Mission</h3>
    <p>At <strong>Remini</strong>, our mission is to preserve memories. We believe that every photo tells a story, and no story should be lost to blurriness, damage, or time. We harness the power of cutting-edge Artificial Intelligence to breathe new life into your visual history.</p>

    <h3>The Technology</h3>
    <p>We are built on top of the latest advancements in Generative Adversarial Networks (GANs) and Transformer models (specifically Gemini 2.5). Unlike traditional photo editors that simply adjust contrast or apply filters, our AI "understands" the content of your image. It recognizes faces, textures, and landscapes, allowing it to reconstruct missing details with unprecedented accuracy.</p>

    <h3>Why Free?</h3>
    <p>We started this project because we were frustrated with existing tools that hide basic restoration features behind expensive paywalls or subscription traps. We believe that high-quality photo restoration should be accessible to everyone—from historians preserving archives to families saving their grandparents' wedding photos.</p>

    <h3>The Team</h3>
    <p>We are a small, passionate team of engineers, designers, and photography enthusiasts dedicated to pushing the boundaries of what's possible in the browser. We are constantly updating our models to provide better results and new features.</p>
  </PageLayout>
);

export const ContactUs: React.FC = () => (
  <PageLayout title="Contact Us">
    <p>We'd love to hear from you! Whether you have a question about our features, need help with a specific photo, or just want to give feedback, our team is ready to answer.</p>

    <div className="grid md:grid-cols-2 gap-8 mt-8">
      <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Icon name="UserRound" className="text-brand-400" /> General Inquiries
        </h3>
        <p className="text-gray-400 mb-4">For general questions about the service or partnership opportunities.</p>
        <a href="mailto:hello@remini.ai" className="text-brand-400 hover:text-brand-300 font-medium">hello@remini.ai</a>
      </div>

      <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Icon name="HelpCircle" className="text-brand-400" /> Support
        </h3>
        <p className="text-gray-400 mb-4">Having trouble with an image? Found a bug? Let us know.</p>
        <a href="mailto:support@remini.ai" className="text-brand-400 hover:text-brand-300 font-medium">support@remini.ai</a>
      </div>
    </div>

    <h3 className="mt-12">Social Media</h3>
    <p>Follow us for updates, tutorials, and featured restorations:</p>
    <div className="flex gap-4 mt-4">
      <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter / X</a>
      <span className="text-gray-700">•</span>
      <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
      <span className="text-gray-700">•</span>
      <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
    </div>
  </PageLayout>
);
