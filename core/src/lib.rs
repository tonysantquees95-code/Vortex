//! Motor do Vortexial (Vetorial Tech). Tudo que varre o disco, identifica jogos e guarda a biblioteca mora aqui,
//! com a mesma interface JSON para o app de Windows (Tauri) e para os testes. O Android implementa a ponte nativa.
pub mod hash;
pub mod plataformas;
pub mod titulo;
pub mod midia;
pub mod biblioteca;
pub mod api;
pub mod emuladores;
pub mod modo_jogo;
pub mod pacotes;
pub mod organizador;
pub mod limpeza;
pub mod nucleos;
pub mod loja;
pub mod nuvem;
pub mod pc;
pub mod sistema;
pub mod perfil_jogo;
pub mod instalador;
pub mod autoconfig;
