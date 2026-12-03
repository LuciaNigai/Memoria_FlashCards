package com.lucia.memoria.mapper;

import com.lucia.memoria.dto.local.CardRequestDTO;
import com.lucia.memoria.dto.local.CardResponseDTO;
import com.lucia.memoria.model.Card;
import java.util.List;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;


@Mapper(uses = {FieldMapper.class})
public interface CardMapper {

  @Mapping(target = "templateId", source = "template.publicId")
  @Mapping(target = "deckId", source = "deck.publicId")
  @Mapping(target = "id", source = "publicId")
  CardRequestDTO toRequestDTO(Card card);

  List<CardRequestDTO> toRequestDTOList(List<Card> cards);

  @Mapping(target = "templateId", source = "template.publicId")
  @Mapping(target = "deckId", source = "deck.publicId")
  @Mapping(target = "id", source = "publicId")
  CardResponseDTO toResponseDTO(Card card);
}
