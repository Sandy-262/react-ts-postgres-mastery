// Java 21 Sealed Interface <-> TypeScript Discriminated Union Bridge
public sealed interface FetchResult<T>
    permits FetchResult.Idle, FetchResult.Loading, FetchResult.Ok, FetchResult.Fail {

  record Idle<T>() implements FetchResult<T> {}
  record Loading<T>() implements FetchResult<T> {}
  record Ok<T>(T data) implements FetchResult<T> {}
  record Fail<T>(String message) implements FetchResult<T> {}

  static <T> String describe(FetchResult<T> result) {
    return switch (result) {
      case Idle<T> i -> "Ready to fetch";
      case Loading<T> l -> "Loading...";
      case Ok<T> o -> "Loaded: " + o.data();
      case Fail<T> f -> "Error: " + f.message();
    };
  }
}
