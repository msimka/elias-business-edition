defmodule EliasBusinessEdition.Application do
  @moduledoc """
  OTP Application for Elias Business Edition.
  
  Manages supervision tree for all business edition components following
  the minimal 4-file component architecture pattern.
  """
  
  use Application
  
  @impl true
  def start(_type, _args) do
    children = [
      # Core business edition supervisors
      {EliasBusinessEdition.FoxProParser.Supervisor, []},
      {EliasBusinessEdition.StructCoderGenerator.Supervisor, []},
      {EliasBusinessEdition.BusinessIntelligence.Supervisor, []},
      {EliasBusinessEdition.MultiTenant.Supervisor, []},
      {EliasBusinessEdition.QualityAssurance.Supervisor, []},
      
      # Web endpoint
      EliasBusinessEditionWeb.Endpoint,
      
      # Database and storage
      EliasBusinessEdition.Repo,
      {Phoenix.PubSub, name: EliasBusinessEdition.PubSub},
      
      # Background job processing
      {Oban, Application.fetch_env!(:elias_business_edition, Oban)},
      
      # Caching layer
      {Cachex, name: :business_edition_cache}
    ]
    
    opts = [strategy: :one_for_one, name: EliasBusinessEdition.Supervisor]
    Supervisor.start_link(children, opts)
  end
  
  @impl true
  def config_change(changed, _new, removed) do
    EliasBusinessEditionWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end