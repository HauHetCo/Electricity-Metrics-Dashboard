import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("EMD")


def main() -> None:
    """Κύρια συνάρτηση εκτέλεσης της εφαρμογής EMD."""
    logger.info("Η εφαρμογή EMD ξεκίνησε επιτυχώς.")
    print("Καλώς ήρθατε στο EMD!")


if __name__ == "__main__":
    main()
