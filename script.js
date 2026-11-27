const articles = [
      {
        id: 1, category: "Travel", title: "A weekend beside the mountains",
        excerpt: "A gentle guide to slowing down, finding a beautiful view and enjoying a short escape from busy city life.",
        date: "June 12", read: "5 min read",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
        alt: "Mountain peaks under a clear sky",
        paragraphs: [
          "A weekend away does not need a complicated plan. Sometimes the best trip begins with a small bag, a comfortable pair of shoes and the decision to explore somewhere new.",
          "Start your morning early, take the quieter road and leave a little space in your schedule. A scenic walk, a local café and a place to watch the sunset can become the best parts of the journey.",
          "Remember to carry water, check the weather and respect the natural environment. Leave places as beautiful as you found them, and take home memories rather than souvenirs."
        ],
        heading: "Make the most of a short trip",
        extra: "Choose one main activity each day instead of filling every hour. That gives you time to notice the small details, talk to local people and enjoy the journey without rushing."
      },
      {
        id: 2, category: "Lifestyle", title: "Create a calmer morning routine",
        excerpt: "Small habits that can make your mornings feel more peaceful, organised and personal.",
        date: "June 10", read: "4 min read",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        alt: "Coffee cup on a wooden table",
        paragraphs: [
          "A calmer morning begins the night before. Put the things you need in one place, choose comfortable clothes and make a short list of your priorities.",
          "When you wake up, try giving yourself a few minutes before checking notifications. Drink some water, open the curtains and let natural light into your room.",
          "Your routine does not have to look like anyone else's. Start with one small habit that feels realistic, then build on it when it becomes part of your day."
        ],
        heading: "Keep it simple",
        extra: "Try a ten-minute routine for one week. Consistency matters more than creating a perfect schedule that is difficult to follow."
      },
      {
        id: 3, category: "Food", title: "A colourful bowl for busy days",
        excerpt: "An easy meal idea using grains, fresh vegetables and a simple dressing for a satisfying lunch.",
        date: "June 08", read: "6 min read",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
        alt: "Fresh colourful vegetable salad bowl",
        paragraphs: [
          "A colourful bowl is a flexible way to put together lunch when time is short. Begin with a base such as rice, couscous or another grain you already enjoy.",
          "Add a mix of vegetables for crunch and colour. Beans, lentils, eggs or another protein can make the meal more filling. Use what you have rather than buying a long list of ingredients.",
          "For a quick dressing, mix olive oil, lemon juice, a little mustard, salt and pepper. Taste as you go and adjust the flavour to suit you."
        ],
        heading: "Build your own bowl",
        extra: "Prepare a few ingredients in advance and store them safely in the refrigerator. Keep the dressing separate until you are ready to eat so the vegetables stay fresh."
      },
      {
        id: 4, category: "Creativity", title: "Make room for creative thinking",
        excerpt: "Simple ways to collect ideas, get past a blank page and enjoy the process of making something.",
        date: "June 05", read: "5 min read",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
        alt: "Notebook and pen on a desk",
        paragraphs: [
          "Creative work often starts with noticing things. Keep a notebook or a note on your phone for interesting phrases, questions, colours and moments from everyday life.",
          "When you feel stuck, make the first version deliberately imperfect. Write for ten minutes, sketch a rough shape or collect references without judging them immediately.",
          "Taking a short break can help you return with a fresh perspective. Creativity is not always a sudden flash of inspiration; it can also be the result of showing up regularly."
        ],
        heading: "Try a small creative challenge",
        extra: "Choose one subject and spend ten minutes making something about it each day for a week. At the end, look back at what you created and notice which ideas you want to develop further."
      },
      {
        id: 5, category: "Lifestyle", title: "Make your space feel more like you",
        excerpt: "A few affordable ideas for making a room feel welcoming, useful and full of personality.",
        date: "June 02", read: "3 min read",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
        alt: "Warm and comfortable living room",
        paragraphs: [
          "A comfortable room is not about buying everything new. Begin by clearing the surfaces you use most and keeping the things that make your daily routine easier.",
          "Soft lighting, a favourite book, a plant or a framed photograph can make a space feel more personal. Reuse what you already own before spending money on decorations.",
          "Think about how you use the room. A clear desk may help you focus, while a cosy chair can create a quiet place to read or rest."
        ],
        heading: "Start with one corner",
        extra: "Choose a small area and improve it first. A few thoughtful changes can make a bigger difference than trying to redesign the whole room at once."
      },
      {
        id: 6, category: "Travel", title: "Find wonder in your own city",
        excerpt: "You do not always need a plane ticket to discover something new. Try exploring your neighbourhood with fresh eyes.",
        date: "May 29", read: "4 min read",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80",
        alt: "City buildings at sunset",
        paragraphs: [
          "It is easy to overlook the places we pass every day. Set aside an afternoon to walk down a street you rarely visit or stop at a small business you have always wondered about.",
          "Look for public gardens, local markets, libraries, old buildings and places where people gather. You may discover a new favourite spot close to home.",
          "Be respectful when taking photographs, check opening hours and keep safety in mind. The goal is to be curious, not to rush through a checklist."
        ],
        heading: "Be a visitor for a day",
        extra: "Choose a neighbourhood, plan one stop for food and one place to explore, then leave the rest of the day open for surprises."
      }
    ];

    const posts = document.getElementById("posts");
    const empty = document.getElementById("empty");
    let activeCategory = "All";

    function renderPosts() {
      const query = document.getElementById("searchInput").value.trim().toLowerCase();
      const filtered = articles.filter(article => {
        const categoryMatch = activeCategory === "All" || article.category === activeCategory;
        const text = (article.title + " " + article.excerpt + " " + article.category).toLowerCase();
        return categoryMatch && text.includes(query);
      });

      posts.querySelectorAll(".post-card").forEach(card => card.remove());
      empty.style.display = filtered.length ? "none" : "block";

      filtered.forEach(article => {
        const card = document.createElement("article");
        card.className = "post-card";
        card.innerHTML = `
          <img src="${article.image}" alt="${article.alt}" loading="lazy">
          <div class="post-body">
            <div class="tag">${article.category}</div>
            <h3>${article.title}</h3>
            <p>${article.excerpt}</p>
            <div class="post-meta">
              <span>${article.date} · ${article.read}</span>
              <button class="read-btn" data-read="${article.id}">Read story →</button>
            </div>
          </div>`;
        posts.appendChild(card);
      });
    }

    function openArticle(id) {
      const article = articles.find(item => item.id === Number(id));
      if (!article) return;
      document.getElementById("modalCategory").textContent = article.category;
      document.getElementById("modalTitle").textContent = article.title;
      document.getElementById("modalMeta").textContent = `${article.date} · ${article.read} · WanderNotes`;
      document.getElementById("modalImage").src = article.image;
      document.getElementById("modalImage").alt = article.alt;
      document.getElementById("modalText").innerHTML =
        article.paragraphs.map(p => `<p>${p}</p>`).join("") +
        `<h3>${article.heading}</h3><p>${article.extra}</p>`;
      document.getElementById("postModal").classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeArticle() {
      document.getElementById("postModal").classList.remove("open");
      document.body.style.overflow = "";
    }

    document.getElementById("filters").addEventListener("click", event => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
      renderPosts();
    });

    document.getElementById("searchInput").addEventListener("input", renderPosts);

    document.querySelectorAll("[data-side-category]").forEach(button => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.sideCategory;
        document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.category === activeCategory));
        renderPosts();
        document.getElementById("latest").scrollIntoView({ behavior: "smooth" });
      });
    });

    posts.addEventListener("click", event => {
      const button = event.target.closest("[data-read]");
      if (button) openArticle(button.dataset.read);
    });

    document.getElementById("modalClose").addEventListener("click", closeArticle);
    document.getElementById("postModal").addEventListener("click", event => {
      if (event.target.id === "postModal") closeArticle();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeArticle();
    });

    document.getElementById("subscribeForm").addEventListener("submit", event => {
      event.preventDefault();
      const email = document.getElementById("email").value.trim();
      showToast(`Thanks for subscribing, ${email}!`);
      event.target.reset();
    });

    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.style.display = "block";
      setTimeout(() => toast.style.display = "none", 3500);
    }

    document.getElementById("menuBtn").addEventListener("click", () => {
      document.getElementById("navlinks").classList.toggle("show");
    });

    document.getElementById("year").textContent = new Date().getFullYear();
    document . querySelector(".subscribe-btn").addEventListener("click", () => {
        document.getElementById("email").focus();
    })
    renderPosts();