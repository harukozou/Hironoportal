<template>
  <section id="attractions" class="section attractions-section">
    <div class="container">
      <!-- Woodcraft -->
      <div class="attraction-item reverse">
        <div class="attraction-text">
          <h3>大野木工</h3>
          <p>
            職人の手で一つ一つ作られた温かみのある木の器。<br />
            美しい木目と手触りに癒される逸品です。丁寧な手仕事の技。<br />
            「木のクラフト」を代表する伝統工芸品。<br />
            日常を豊かにする「手仕事の器」に出会えます。
          </p>
          <NuxtLink to="/attractions/ohno-woodcraft" class="view-more"
            >View more <i class="fas fa-arrow-right"></i
          ></NuxtLink>
        </div>
        <NuxtLink to="/attractions/ohno-woodcraft" class="attraction-image">
          <img src="/images/post_oono4.jpg" alt="大野木工の器" />
        </NuxtLink>
      </div>

      <!-- Starry Sky -->
      <div class="attraction-item">
        <div class="attraction-text">
          <h3>美しい星空</h3>
          <p>
            環境省「星空継続観察」で日本一に輝いたこともある洋野町の星空。<br />
            肉眼で天の川が見えるほどの暗さと澄んだ空気。<br />
            満天の星に包まれる感動体験を。
          </p>
          <NuxtLink to="/attractions/starry-sky" class="view-more"
            >View more <i class="fas fa-arrow-right"></i
          ></NuxtLink>
        </div>
        <NuxtLink to="/attractions/starry-sky" class="attraction-image">
          <img
            src="/images/926883c28ecdd-ac26-4bbd-902f-c3bab98d2007_l.jpg"
            alt="洋野町の星空"
          />
        </NuxtLink>
      </div>

      <!-- Seafood -->
      <div class="attraction-item reverse">
        <div class="attraction-text">
          <h3>海産物</h3>
          <p>
            北三陸の豊かな海で育った新鮮なウニやホヤ。<br />
            「洋野うに牧場の四年うに」は絶品です。<br />
            豊かな海からの贈り物をご賞味ください。
          </p>
          <NuxtLink to="/attractions/seafood" class="view-more"
            >View more <i class="fas fa-arrow-right"></i
          ></NuxtLink>
        </div>
        <NuxtLink to="/attractions/seafood" class="attraction-image">
          <img
            src="/images/b5f04e6a-52ec-421c-be8e-af40d227e724.jpg"
            alt="洋野町のウニ"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
