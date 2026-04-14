// // Prevents additional console window on Windows in release, DO NOT REMOVE!!
// #![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// fn main() {
//     my_salt_app_lib::run()
// }

use tauri_plugin_sql::{Builder, Migration, MigrationKind};

fn main() {
    tauri::Builder::default()
        .plugin(
            Builder::default()
                .add_migrations(
                    "sqlite:pool.db",
                    vec![Migration {
                        version: 1,
                        description: "create history table",
                        sql: "
                CREATE TABLE history (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  target REAL,
                  current REAL,
                  volume REAL,
                  bags REAL,
                  created_at TEXT
                );
              ",
                        kind: MigrationKind::Up,
                    }],
                )
                .build(),
        )
        .run(tauri::generate_context!())
        .expect("error");
}
