defmodule EliasBusinessEdition.MixProject do
  use Mix.Project

  def project do
    [
      app: :elias_business_edition,
      version: "1.0.0",
      elixir: "~> 1.15",
      start_permanent: Mix.env() == :prod,
      deps: deps(),
      
      # Project metadata
      name: "Elias Business Edition",
      description: "AI-powered FoxPro migration to StructCoder applications on Elias OS",
      homepage_url: "https://elias.business",
      source_url: "https://github.com/elias/business-edition",
      
      # Package configuration
      package: package(),
      
      # Documentation
      docs: docs(),
      
      # Dialyzer for static analysis
      dialyzer: dialyzer(),
      
      # Test coverage
      test_coverage: [tool: ExCoveralls],
      preferred_cli_env: [
        coveralls: :test,
        "coveralls.detail": :test,
        "coveralls.post": :test,
        "coveralls.html": :test
      ]
    ]
  end

  def application do
    [
      extra_applications: [:logger, :runtime_tools],
      mod: {EliasBusinessEdition.Application, []},
      registered: [
        EliasBusinessEdition.FoxProParser.ASTParser,
        EliasBusinessEdition.StructCoderGenerator.CodeTranslator,
        EliasBusinessEdition.BusinessIntelligence.PatternRecognizer,
        EliasBusinessEdition.MultiTenant.TenantManager
      ]
    ]
  end

  defp deps do
    [
      # Core Elias OS dependencies
      {:elias_core, "~> 1.0", path: "../elias_garden_elixir"},
      
      # Web framework and API
      {:phoenix, "~> 1.7.0"},
      {:phoenix_live_view, "~> 0.20.0"},
      {:phoenix_html, "~> 3.3"},
      {:phoenix_live_reload, "~> 1.4", only: :dev},
      {:phoenix_live_dashboard, "~> 0.8.0"},
      {:telemetry_metrics, "~> 0.6"},
      {:telemetry_poller, "~> 1.0"},
      
      # Database and storage
      {:ecto_sql, "~> 3.10"},
      {:postgrex, ">= 0.0.0"},
      {:phoenix_ecto, "~> 4.4"},
      
      # JSON handling
      {:jason, "~> 1.4"},
      {:poison, "~> 5.0"},
      
      # HTTP client and APIs
      {:httpoison, "~> 2.0"},
      {:finch, "~> 0.16"},
      
      # Authentication and authorization
      {:guardian, "~> 2.3"},
      {:bcrypt_elixir, "~> 3.0"},
      {:pow, "~> 1.0"},
      
      # Caching and performance
      {:cachex, "~> 3.6"},
      {:redix, "~> 1.2"},
      {:poolboy, "~> 1.5"},
      
      # Background job processing
      {:oban, "~> 2.15"},
      
      # File processing and parsing
      {:nimble_csv, "~> 1.2"},
      {:csv, "~> 3.0"},
      {:binary_parser, "~> 2.0"},
      
      # AI and machine learning
      {:nx, "~> 0.6"},
      {:axon, "~> 0.6"},
      {:bumblebee, "~> 0.4"},
      {:explorer, "~> 0.7"},
      
      # Natural language processing
      {:tokenizers, "~> 0.4"},
      {:transformers, "~> 0.1"},
      
      # Monitoring and observability
      {:telemetry, "~> 1.2"},
      {:prometheus_ex, "~> 3.0"},
      {:new_relic_agent, "~> 1.29"},
      {:sentry, "~> 10.0"},
      
      # Testing and quality
      {:ex_unit_notifier, "~> 1.3", only: :test},
      {:excoveralls, "~> 0.18", only: :test},
      {:mock, "~> 0.3", only: :test},
      {:bypass, "~> 2.1", only: :test},
      
      # Development tools
      {:phoenix_live_reload, "~> 1.4", only: :dev},
      {:floki, ">= 0.30.0", only: :test},
      {:dialyxir, "~> 1.4", only: [:dev, :test], runtime: false},
      {:credo, "~> 1.7", only: [:dev, :test], runtime: false},
      {:ex_doc, "~> 0.30", only: :dev, runtime: false},
      
      # Security
      {:sobelow, "~> 0.13", only: [:dev, :test], runtime: false},
      {:mix_audit, "~> 2.1", only: [:dev, :test], runtime: false},
      
      # Deployment
      {:distillery, "~> 2.1"},
      {:edeliver, ">= 1.9.0"}
    ]
  end

  defp package do
    [
      name: "elias_business_edition",
      files: ~w(lib specs docs mix.exs README.md LICENSE),
      maintainers: ["Elias Development Team"],
      licenses: ["Proprietary"],
      links: %{
        "Homepage" => "https://elias.business",
        "Documentation" => "https://docs.elias.business/business-edition"
      }
    ]
  end

  defp docs do
    [
      name: "Elias Business Edition",
      source_ref: "v1.0.0",
      main: "EliasBusinessEdition",
      logo: "assets/elias_business_logo.png",
      extras: [
        "README.md",
        "docs/user_manual/foxpro_ast_parser_user_manual.md",
        "docs/architecture_overview.md",
        "docs/component_integration_guide.md",
        "docs/tank_building_methodology.md"
      ],
      groups_for_extras: [
        "User Manuals": Path.wildcard("docs/user_manual/*.md"),
        "Architecture": [
          "docs/architecture_overview.md",
          "docs/component_integration_guide.md"
        ],
        "Development": [
          "docs/tank_building_methodology.md",
          "docs/contributing.md"
        ]
      ],
      groups_for_modules: [
        "FoxPro Analysis": [
          EliasBusinessEdition.FoxProParser.ASTParser,
          EliasBusinessEdition.FoxProParser.SchemaExtractor,
          EliasBusinessEdition.FoxProParser.BusinessRuleIdentifier
        ],
        "StructCoder Generation": [
          EliasBusinessEdition.StructCoderGenerator.CodeTranslator,
          EliasBusinessEdition.StructCoderGenerator.UIModernizer,
          EliasBusinessEdition.StructCoderGenerator.WorkflowGenerator
        ],
        "Business Intelligence": [
          EliasBusinessEdition.BusinessIntelligence.PatternRecognizer,
          EliasBusinessEdition.BusinessIntelligence.ValueCalculator,
          EliasBusinessEdition.BusinessIntelligence.RiskAssessor
        ],
        "Multi-Tenant": [
          EliasBusinessEdition.MultiTenant.TenantManager,
          EliasBusinessEdition.MultiTenant.BillingEngine,
          EliasBusinessEdition.MultiTenant.AnalyticsCollector
        ],
        "Quality Assurance": [
          EliasBusinessEdition.QualityAssurance.FunctionalValidator,
          EliasBusinessEdition.QualityAssurance.PerformanceBenchmarker,
          EliasBusinessEdition.QualityAssurance.SecurityScanner
        ]
      ]
    ]
  end

  defp dialyzer do
    [
      plt_add_apps: [:mix, :ex_unit],
      plt_core_path: "priv/plts",
      plt_file: {:no_warn, "priv/plts/dialyzer.plt"},
      flags: [
        :error_handling,
        :race_conditions,
        :underspecs,
        :unknown,
        :unmatched_returns
      ]
    ]
  end
end