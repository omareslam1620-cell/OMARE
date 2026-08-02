/* ============================================================
   Omar Eslam Code Studio — Route registration
   Ties together Router + Views. Runs after all other scripts.
   ============================================================ */

Router.add('/splash', Views.splash);
Router.add('/onboarding', Views.onboarding);
Router.add('/login', Views.login);
Router.add('/signup', Views.signup);
Router.add('/home', Views.home);
Router.add('/search', Views.search);
Router.add('/categories', Views.categories);
Router.add('/all-courses', Views.allCourses);
Router.add('/course/:id', Views.courseDetails);
Router.add('/lesson/:courseId/:lessonId', Views.lesson);
Router.add('/code-editor/:language', Views.codeEditor);
Router.add('/quiz/:courseId', Views.quiz);
Router.add('/challenges', Views.challenges);
Router.add('/certificates', Views.certificates);
Router.add('/xp-level', Views.xpLevel);
Router.add('/achievements', Views.achievements);
Router.add('/profile', Views.profile);
Router.add('/settings', Views.settings);
Router.add('/notifications', Views.notifications);
Router.add('/favorites', Views.favorites);
Router.add('/downloads', Views.downloads);
Router.add('/cart', Views.cart);
Router.add('/checkout', Views.checkout);
Router.add('/payment-success', Views.paymentSuccess);
Router.add('/share/:courseId', Views.share);
