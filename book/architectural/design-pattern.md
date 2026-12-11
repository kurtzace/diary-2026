Creational Pattern
Structural Pattern
Behavioral Pattern


single
```
class Singleton(object):
    def __new__(cls):
    # hasattr method checks if the class object an instance property or not.
    if not hasattr(cls, 'instance'):
    cls.instance = super(Singleton, cls).__new__(cls)
    return cls.instance
```

## Factory Pattern

A factory centralizes object creation and returns an implementation based on an input choice. The caller depends on the shared interface rather than constructing concrete classes directly.

```python
from abc import ABC, abstractmethod


class Music(ABC):
    @abstractmethod
    def play(self) -> None:
        """Play this music format."""


class Mp3(Music):
    def play(self) -> None:
        print("Playing MP3 music")


class Ogg(Music):
    def play(self) -> None:
        print("Playing Ogg music")


class MusicFactory:
    _formats = {"mp3": Mp3, "ogg": Ogg}

    @classmethod
    def create(cls, format_name: str) -> Music:
        try:
            music_type = cls._formats[format_name.lower()]
        except KeyError:
            raise ValueError(f"Unsupported music format: {format_name}") from None
        return music_type()


music = MusicFactory.create("mp3")
music.play()
```

## Strategy Pattern

The Strategy Pattern puts interchangeable behaviors behind a shared interface. A context object delegates work to its selected strategy, which can be changed without modifying the context. Here, animals use different walking strategies: a snake slithers and a four-legged animal walks on all four legs.

```python
from abc import ABC, abstractmethod
from typing import Callable


class Animal:
    def __init__(self, name: str, walk_strategy: Callable[[str], None]) -> None:
        self.name = name
        self._walk_strategy = walk_strategy

    def walk(self) -> None:
        self._walk_strategy(self.name)

    def set_walk_strategy(self, strategy: Callable[[str], None]) -> None:
        self._walk_strategy = strategy


def snake_walk(name: str) -> None:
    print(f"{name} slithers side to side.")


def four_legged_animal_walk(name: str) -> None:
    print(f"{name} walks on all four legs.")


king_cobra = Animal("King Cobra", snake_walk)
elephant = Animal("Elephant", four_legged_animal_walk)

king_cobra.walk()
elephant.walk()
```

## Proxy - struct
```
from abc import ABC, abstractmethod
import time


# 1. Subject Interface
class Database(ABC):

  @abstractmethod
  def query(self, sql: str) -> str:
    pass


# 2. RealSubject (Heavy resource)
class RealDatabase(Database):

  def __init__(self):
    print("Connecting to database (expensive operation)...")
    time.sleep(2)  # Simulating slow connection

  def query(self, sql: str) -> str:
    return f"Result for '{sql}'"


# 3. Proxy
class DatabaseProxy(Database):

  def __init__(self, user_role: str):
    self._real_db: RealDatabase | None = None
    self._user_role = user_role

  def query(self, sql: str) -> str:
    # Access Control (Protection Proxy)
    if self._user_role != "admin" and "DELETE" in sql.upper():
      raise PermissionError("Access Denied: Only admins can run DELETE.")

    # Lazy Initialization (Virtual Proxy)
    if self._real_db is None:
      self._real_db = RealDatabase()

    # Logging
    print(f"[LOG] Executing query as {self._user_role}: {sql}")

    # Delegate to RealSubject
    return self._real_db.query(sql)


# Client Code
def run_app(db: Database):
  print("App initialized.")
  # The database isn't connected yet until query() is called
  print(db.query("SELECT * FROM users"))


if __name__ == "__main__":
  proxy_db = DatabaseProxy(user_role="guest")
  run_app(proxy_db)

```


• Virtual Proxy. Delays the creation and initialization of expensive objects (like large images or database connections) until they are genuinely needed.
• Protection Proxy. Checks if the caller has the required permissions or authentication before forwarding a request to the real object.
• Caching Proxy. Stores the results of expensive operations and returns the cached data for repeated identical requests.
• Remote Proxy. Acts as a local representative for an object running in a different address space or over a network, handling serialization and communication.
• Smart Reference. Performs extra actions when an object is accessed, such as reference counting to free memory when no clients are using 